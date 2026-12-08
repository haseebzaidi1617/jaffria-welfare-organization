/**
 * Secure Backend Endpoint for Admin Activities Gallery.
 * Public GET /api/gallery returns read-only gallery items.
 * All mutating operations (POST, PUT, PATCH, DELETE) and ?action=validate
 * strictly require a valid, verified admin HttpOnly session cookie.
 */

const {
  OWNER,
  REPO,
  BRANCH,
  sendJson,
  getHeaders,
  readBody,
  requireAdminSession
} = require("./_auth");

const GALLERY_JSON_PATH = "data/ceo-gallery.json";
const IMAGES_DIR = "assets/images/activities";

async function fetchGalleryJson(token) {
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${GALLERY_JSON_PATH}?ref=${BRANCH}`;
  const headers = token ? getHeaders(token) : { Accept: "application/vnd.github+json", "User-Agent": "Jaffria-Welfare-Org-App" };
  const resp = await fetch(url, { headers });

  if (resp.status === 404) {
    return { items: [], sha: undefined };
  }
  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(err.message || `Failed to read gallery manifest (${resp.status})`);
  }

  const meta = await resp.json();
  const decoded = Buffer.from(meta.content || "", "base64").toString("utf-8");
  let items = [];
  try {
    const parsed = JSON.parse(decoded);
    if (Array.isArray(parsed)) items = parsed;
  } catch {
    items = [];
  }
  return { items, sha: meta.sha };
}

async function saveGalleryJson(token, items, sha, commitMessage) {
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${GALLERY_JSON_PATH}`;
  const encoded = Buffer.from(JSON.stringify(items, null, 2), "utf-8").toString("base64");
  const resp = await fetch(url, {
    method: "PUT",
    headers: getHeaders(token),
    body: JSON.stringify({
      message: commitMessage,
      content: encoded,
      sha,
      branch: BRANCH
    })
  });

  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(err.message || `Failed to update gallery manifest (${resp.status})`);
  }
}

function resolveExtension(name, contentType) {
  const mimeMap = {
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/heic": "heic",
    "image/heif": "heif"
  };
  if (contentType && mimeMap[contentType.toLowerCase()]) {
    return mimeMap[contentType.toLowerCase()];
  }
  const match = String(name || "").toLowerCase().match(/\.([a-z0-9]{2,5})$/);
  return match ? match[1] : "jpg";
}

function slugify(text) {
  return (
    String(text || "activity")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 32) || "activity"
  );
}

function validateBilingualMeta(body) {
  const enTitle = String(body.enTitle || "").trim();
  const urTitle = String(body.urTitle || "").trim();
  const enDesc = String(body.enDesc || "").trim();
  const urDesc = String(body.urDesc || "").trim();
  const rawTagEn = String(body.tagEn || "").trim();
  const rawTagUr = String(body.tagUr || "").trim();

  if (!enTitle || !urTitle) {
    return { valid: false, error: "Both English Title and Urdu Title are required." };
  }
  if (!enDesc || !urDesc) {
    return { valid: false, error: "Both English Description and Urdu Description are required." };
  }
  if ((rawTagEn && !rawTagUr) || (!rawTagEn && rawTagUr)) {
    return {
      valid: false,
      error: "Please enter both English and Urdu Category Tags (or leave both blank for default)."
    };
  }

  return {
    valid: true,
    meta: {
      enTitle,
      urTitle,
      enDesc,
      urDesc,
      tagEn: rawTagEn || "Admin Update",
      tagUr: rawTagUr || "ایڈمن اپڈیٹ"
    }
  };
}

function findGalleryRecord(list, target) {
  const targetId = String(target.id || "").trim();
  const targetSrc = String(target.src || "").trim();
  const targetPath = String(target.path || "").trim();
  return list.findIndex(
    (item) =>
      (targetId && item.id === targetId) ||
      (targetSrc && item.src === targetSrc) ||
      (targetPath && item.path === targetPath)
  );
}

module.exports = async function handler(req, res) {
  const method = (req.method || "GET").toUpperCase();
  const urlObj = new URL(req.url || "/api/gallery", "http://localhost");
  const action = urlObj.searchParams.get("action");

  if (method === "GET") {
    if (action === "validate") {
      const auth = await requireAdminSession(req);
      if (!auth.valid) {
        return sendJson(res, auth.status, { valid: false, error: auth.error });
      }
      return sendJson(res, 200, { valid: true, user: auth.user });
    }

    try {
      const token = (process.env.GITHUB_TOKEN || "").trim();
      const { items } = await fetchGalleryJson(token || null);
      return sendJson(res, 200, { items });
    } catch (err) {
      return sendJson(res, 502, { error: err.message });
    }
  }

  // All mutating operations (upload, edit & delete) strictly require a verified admin session
  const auth = await requireAdminSession(req);
  if (!auth.valid) {
    return sendJson(res, auth.status, { error: auth.error });
  }
  const token = auth.token;

  if (method === "POST") {
    try {
      const body = await readBody(req);
      const files = Array.isArray(body.files) ? body.files : [];
      if (files.length === 0) {
        return sendJson(res, 400, { error: "Please select at least one image to upload." });
      }

      const requestedEventId = String(body.eventId || "").trim();
      const { items: currentList, sha: manifestSha } = await fetchGalleryJson(token);

      let eventMeta = null;
      if (requestedEventId) {
        const existingEventItem = currentList.find((item) => item.eventId === requestedEventId);
        if (!existingEventItem) {
          return sendJson(res, 404, { error: "Selected event album was not found." });
        }
        eventMeta = {
          eventId: existingEventItem.eventId,
          eventDate: String(existingEventItem.eventDate || "").trim() || new Date().toISOString().slice(0, 10),
          enTitle: existingEventItem.eventEnTitle || existingEventItem.enTitle,
          urTitle: existingEventItem.eventUrTitle || existingEventItem.urTitle,
          enDesc: existingEventItem.eventEnDesc || existingEventItem.enDesc,
          urDesc: existingEventItem.eventUrDesc || existingEventItem.urDesc,
          tagEn: existingEventItem.tagEn || "Admin Update",
          tagUr: existingEventItem.tagUr || "ایڈمن اپڈیٹ"
        };
      } else {
        const metaCheck = validateBilingualMeta(body);
        if (!metaCheck.valid) {
          return sendJson(res, 400, { error: metaCheck.error });
        }
        eventMeta = {
          ...metaCheck.meta,
          eventDate: String(body.eventDate || "").trim() || new Date().toISOString().slice(0, 10),
          eventId: ""
        };
      }

      const cleanedFiles = files.map((f, idx) => {
        const cleanBase64 = String(f.base64 || "").replace(/^data:[^;]+;base64,/, "").trim();
        if (!cleanBase64) {
          throw new Error(`Invalid image payload for file #${idx + 1}.`);
        }
        return {
          name: f.name,
          contentType: f.contentType,
          cleanBase64,
          captionEn: String(f.captionEn || "").trim(),
          captionUr: String(f.captionUr || "").trim()
        };
      });

      const newlyAdded = [];
      const baseTs = Date.now();
      const slug = slugify(eventMeta.enTitle || "activity");
      const finalEventId = eventMeta.eventId || `evt-${baseTs}-${slug}`;

      for (let i = 0; i < cleanedFiles.length; i += 1) {
        const f = cleanedFiles[i];
        const ext = resolveExtension(f.name, f.contentType);
        const fileName = `${baseTs}-${i + 1}-${slug}.${ext}`;
        const repoPath = `${IMAGES_DIR}/${fileName}`;

        const putResp = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/contents/${repoPath}`, {
          method: "PUT",
          headers: getHeaders(token),
          body: JSON.stringify({
            message: `Admin gallery upload: ${fileName}`,
            content: f.cleanBase64,
            branch: BRANCH
          })
        });

        if (!putResp.ok) {
          const err = await putResp.json().catch(() => ({}));
          return sendJson(res, putResp.status, {
            error: err.message || `GitHub image upload failed for ${fileName} (${putResp.status}).`
          });
        }

        const id = `${baseTs}-${i + 1}-${Math.random().toString(36).slice(2, 7)}`;
        const enItemTitle = f.captionEn || (cleanedFiles.length > 1 ? `${eventMeta.enTitle} (${i + 1})` : eventMeta.enTitle);
        const urItemTitle = f.captionUr || (cleanedFiles.length > 1 ? `${eventMeta.urTitle} (${i + 1})` : eventMeta.urTitle);
        newlyAdded.push({
          id,
          eventId: finalEventId,
          eventDate: eventMeta.eventDate,
          eventEnTitle: eventMeta.enTitle,
          eventUrTitle: eventMeta.urTitle,
          eventEnDesc: eventMeta.enDesc,
          eventUrDesc: eventMeta.urDesc,
          captionEn: f.captionEn,
          captionUr: f.captionUr,
          path: repoPath,
          src: `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}/${repoPath}`,
          tagEn: eventMeta.tagEn,
          tagUr: eventMeta.tagUr,
          enTitle: enItemTitle,
          urTitle: urItemTitle,
          enDesc: eventMeta.enDesc,
          urDesc: eventMeta.urDesc,
          publishedAt: new Date().toISOString()
        });
      }

      const updatedList = [...newlyAdded.reverse(), ...currentList];
      await saveGalleryJson(
        token,
        updatedList,
        manifestSha,
        `Publish ${newlyAdded.length} photo(s) to event: ${eventMeta.enTitle}`
      );

      return sendJson(res, 200, { ok: true, uploadedCount: newlyAdded.length, eventId: finalEventId, items: updatedList });
    } catch (err) {
      return sendJson(res, 400, { error: err.message || "Unexpected upload error." });
    }
  }

  if (method === "PUT" || method === "PATCH") {
    try {
      const body = await readBody(req);
      const metaCheck = validateBilingualMeta(body);
      if (!metaCheck.valid) {
        return sendJson(res, 400, { error: metaCheck.error });
      }
      const meta = metaCheck.meta;
      const eventDate = String(body.eventDate || "").trim();

      const { items: currentList, sha: manifestSha } = await fetchGalleryJson(token);

      if (body.mode === "event" && body.eventId) {
        const targetEventId = String(body.eventId).trim();
        const hasMatch = currentList.some((item) => item.eventId === targetEventId);
        if (!hasMatch) {
          return sendJson(res, 404, { error: "Selected event album was not found." });
        }

        const updatedList = currentList.map((item) => {
          if (item.eventId !== targetEventId) return item;
          return {
            ...item,
            eventDate: eventDate || item.eventDate || "",
            eventEnTitle: meta.enTitle,
            eventUrTitle: meta.urTitle,
            eventEnDesc: meta.enDesc,
            eventUrDesc: meta.urDesc,
            tagEn: meta.tagEn,
            tagUr: meta.tagUr,
            enDesc: meta.enDesc,
            urDesc: meta.urDesc,
            updatedAt: new Date().toISOString()
          };
        });

        await saveGalleryJson(
          token,
          updatedList,
          manifestSha,
          `Update event details: ${meta.enTitle}`
        );

        return sendJson(res, 200, { ok: true, eventId: targetEventId, items: updatedList });
      }

      const matchIdx = findGalleryRecord(currentList, body);
      if (matchIdx === -1) {
        return sendJson(res, 404, { error: "Selected gallery record was not found." });
      }

      const existing = currentList[matchIdx];
      const updatedItem = {
        ...existing,
        tagEn: meta.tagEn,
        tagUr: meta.tagUr,
        enTitle: meta.enTitle,
        urTitle: meta.urTitle,
        enDesc: meta.enDesc,
        urDesc: meta.urDesc,
        captionEn: String(body.captionEn !== undefined ? body.captionEn : existing.captionEn || "").trim(),
        captionUr: String(body.captionUr !== undefined ? body.captionUr : existing.captionUr || "").trim(),
        updatedAt: new Date().toISOString()
      };

      const updatedList = currentList.map((item, idx) => (idx === matchIdx ? updatedItem : item));
      await saveGalleryJson(
        token,
        updatedList,
        manifestSha,
        `Update bilingual details: ${updatedItem.enTitle}`
      );

      return sendJson(res, 200, { ok: true, item: updatedItem, items: updatedList });
    } catch (err) {
      return sendJson(res, 500, { error: err.message || "Unexpected update error." });
    }
  }

  if (method === "DELETE") {
    try {
      const body = await readBody(req);
      const { items: currentList, sha: manifestSha } = await fetchGalleryJson(token);

      async function deleteGitHubImage(targetPath) {
        if (!targetPath) return;
        if (!targetPath.startsWith(`${IMAGES_DIR}/`) || targetPath.includes("..")) {
          throw new Error("Invalid image path.");
        }
        const fileMetaResp = await fetch(
          `https://api.github.com/repos/${OWNER}/${REPO}/contents/${targetPath}?ref=${BRANCH}`,
          { headers: getHeaders(token) }
        );
        if (fileMetaResp.ok) {
          const fileMeta = await fileMetaResp.json();
          const delResp = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/contents/${targetPath}`, {
            method: "DELETE",
            headers: getHeaders(token),
            body: JSON.stringify({
              message: `Delete Admin gallery image: ${targetPath}`,
              sha: fileMeta.sha,
              branch: BRANCH
            })
          });
          if (!delResp.ok && delResp.status !== 404) {
            const err = await delResp.json().catch(() => ({}));
            throw new Error(err.message || `Failed to delete image file (${delResp.status}).`);
          }
        }
      }

      function resolveTargetPath(item, explicitPath = "") {
        let p = String(explicitPath || "").trim();
        if (!p && item && item.path) p = item.path;
        else if (!p && item && item.src) {
          const marker = `/${IMAGES_DIR}/`;
          const idx = item.src.indexOf(marker);
          if (idx !== -1) p = item.src.slice(idx + 1).split("?")[0];
        }
        return p;
      }

      if (body.mode === "event" && body.eventId) {
        const targetEventId = String(body.eventId).trim();
        const eventItems = currentList.filter((item) => item.eventId === targetEventId);
        if (eventItems.length === 0) {
          return sendJson(res, 404, { error: "Selected event album was not found." });
        }

        for (const item of eventItems) {
          const p = resolveTargetPath(item);
          await deleteGitHubImage(p);
        }

        const updatedList = currentList.filter((item) => item.eventId !== targetEventId);
        await saveGalleryJson(
          token,
          updatedList,
          manifestSha,
          `Delete event album: ${eventItems[0].eventEnTitle || targetEventId}`
        );
        return sendJson(res, 200, { ok: true, items: updatedList });
      }

      const matchIdx = findGalleryRecord(currentList, body);
      const matched = matchIdx !== -1 ? currentList[matchIdx] : null;
      if (!matched) {
        return sendJson(res, 404, { error: "Selected image was not found in the gallery." });
      }

      const targetPath = resolveTargetPath(matched, body.path);
      await deleteGitHubImage(targetPath);

      const updatedList = currentList.filter((item) => item !== matched);
      await saveGalleryJson(
        token,
        updatedList,
        manifestSha,
        `Delete Admin activity photo: ${matched.enTitle || targetPath || "photo"}`
      );

      return sendJson(res, 200, { ok: true, items: updatedList });
    } catch (err) {
      return sendJson(res, 500, { error: err.message || "Unexpected deletion error." });
    }
  }

  return sendJson(res, 405, { error: `Method ${method} not allowed.` });
};
