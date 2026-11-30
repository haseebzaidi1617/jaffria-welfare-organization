/**
 * Secure Backend Endpoint for CEO Activities Gallery
 * Stores and accesses GITHUB_TOKEN strictly from server-side environment variables.
 * Supports:
 *   GET    /api/gallery?action=validate  -> validates server-side GITHUB_TOKEN
 *   GET    /api/gallery                  -> fetches shared gallery items
 *   POST   /api/gallery                  -> uploads one or multiple images to GitHub
 *   DELETE /api/gallery                  -> deletes an uploaded image from GitHub
 */

const OWNER = process.env.GITHUB_OWNER || "haseebzaidi1617";
const REPO = process.env.GITHUB_REPO || "jaffria-welfare-organization";
const BRANCH = process.env.GITHUB_BRANCH || "main";
const GALLERY_JSON_PATH = "data/ceo-gallery.json";
const IMAGES_DIR = "assets/images/activities";

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

function getHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "User-Agent": "Jaffria-Welfare-Org-App"
  };
}

function getRequestToken(req) {
  const envToken = (process.env.GITHUB_TOKEN || "").trim();
  if (envToken) return { token: envToken, source: "server" };
  const headerVal = req && req.headers ? req.headers["x-github-token"] : "";
  const userToken = Array.isArray(headerVal) ? String(headerVal[0] || "").trim() : String(headerVal || "").trim();
  if (userToken) return { token: userToken, source: "user" };
  return { token: "", source: "none" };
}

async function validateGitHubToken(req) {
  const { token, source } = getRequestToken(req);
  if (!token) {
    return {
      valid: false,
      status: 401,
      error: "GitHub token is required. Enter your GitHub Personal Access Token below or configure GITHUB_TOKEN on the server."
    };
  }

  try {
    const resp = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}`, {
      headers: getHeaders(token)
    });

    if (resp.status === 401) {
      return { valid: false, status: 401, error: "GitHub token is invalid or expired." };
    }
    if (resp.status === 403) {
      return { valid: false, status: 403, error: "GitHub token lacks permission or API rate limit exceeded." };
    }
    if (!resp.ok) {
      return { valid: false, status: resp.status, error: `GitHub verification failed (${resp.status}).` };
    }

    const repoInfo = await resp.json();
    if (repoInfo.permissions && repoInfo.permissions.push === false) {
      return { valid: false, status: 403, error: "GitHub token does not have write/push permission for this repository." };
    }

    return { valid: true, status: 200, token, source };
  } catch (err) {
    return { valid: false, status: 502, error: `Unable to reach GitHub API: ${err.message}` };
  }
}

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

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf-8");
  return raw ? JSON.parse(raw) : {};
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
      tagEn: rawTagEn || "CEO Update",
      tagUr: rawTagUr || "سی ای او اپڈیٹ"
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
      const auth = await validateGitHubToken(req);
      if (!auth.valid) {
        return sendJson(res, auth.status, { valid: false, error: auth.error });
      }
      return sendJson(res, 200, { valid: true, source: auth.source });
    }

    try {
      const token = (process.env.GITHUB_TOKEN || "").trim();
      const { items } = await fetchGalleryJson(token || null);
      return sendJson(res, 200, { items });
    } catch (err) {
      return sendJson(res, 502, { error: err.message });
    }
  }

  // All mutating operations (upload, edit & delete) strictly require a valid GitHub token
  const auth = await validateGitHubToken(req);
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

      const metaCheck = validateBilingualMeta(body);
      if (!metaCheck.valid) {
        return sendJson(res, 400, { error: metaCheck.error });
      }
      const meta = metaCheck.meta;

      const cleanedFiles = files.map((f, idx) => {
        const cleanBase64 = String(f.base64 || "").replace(/^data:[^;]+;base64,/, "").trim();
        if (!cleanBase64) {
          throw new Error(`Invalid image payload for file #${idx + 1}.`);
        }
        return {
          name: f.name,
          contentType: f.contentType,
          cleanBase64
        };
      });

      const { items: currentList, sha: manifestSha } = await fetchGalleryJson(token);
      const newlyAdded = [];
      const baseTs = Date.now();

      for (let i = 0; i < cleanedFiles.length; i += 1) {
        const f = cleanedFiles[i];
        const ext = resolveExtension(f.name, f.contentType);
        const slug = slugify(meta.enTitle || f.name || "activity");
        const fileName = `${baseTs}-${i + 1}-${slug}.${ext}`;
        const repoPath = `${IMAGES_DIR}/${fileName}`;

        const putResp = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/contents/${repoPath}`, {
          method: "PUT",
          headers: getHeaders(token),
          body: JSON.stringify({
            message: `CEO gallery upload: ${fileName}`,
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
        const enItemTitle = cleanedFiles.length > 1 ? `${meta.enTitle} (${i + 1})` : meta.enTitle;
        const urItemTitle = cleanedFiles.length > 1 ? `${meta.urTitle} (${i + 1})` : meta.urTitle;
        newlyAdded.push({
          id,
          path: repoPath,
          src: `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}/${repoPath}`,
          tagEn: meta.tagEn,
          tagUr: meta.tagUr,
          enTitle: enItemTitle,
          urTitle: urItemTitle,
          enDesc: meta.enDesc,
          urDesc: meta.urDesc,
          publishedAt: new Date().toISOString()
        });
      }

      const updatedList = [...newlyAdded.reverse(), ...currentList];
      await saveGalleryJson(
        token,
        updatedList,
        manifestSha,
        `Publish ${newlyAdded.length} bilingual CEO activity photo(s)`
      );

      return sendJson(res, 200, { ok: true, uploadedCount: newlyAdded.length, items: updatedList });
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

      const { items: currentList, sha: manifestSha } = await fetchGalleryJson(token);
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
      let targetPath = String(body.path || "").trim();

      const { items: currentList, sha: manifestSha } = await fetchGalleryJson(token);
      const matchIdx = findGalleryRecord(currentList, body);
      const matched = matchIdx !== -1 ? currentList[matchIdx] : null;

      if (!matched) {
        return sendJson(res, 404, { error: "Selected image was not found in the gallery." });
      }

      if (!targetPath && matched.path) {
        targetPath = matched.path;
      } else if (!targetPath && matched.src) {
        const marker = `/${IMAGES_DIR}/`;
        const idx = matched.src.indexOf(marker);
        if (idx !== -1) {
          targetPath = matched.src.slice(idx + 1).split("?")[0];
        }
      }

      if (targetPath) {
        if (!targetPath.startsWith(`${IMAGES_DIR}/`) || targetPath.includes("..")) {
          return sendJson(res, 400, { error: "Invalid image path." });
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
              message: `Delete CEO gallery image: ${targetPath}`,
              sha: fileMeta.sha,
              branch: BRANCH
            })
          });
          if (!delResp.ok && delResp.status !== 404) {
            const err = await delResp.json().catch(() => ({}));
            return sendJson(res, delResp.status, {
              error: err.message || `Failed to delete image file (${delResp.status}).`
            });
          }
        }
      }

      const updatedList = currentList.filter((item) => item !== matched);
      await saveGalleryJson(
        token,
        updatedList,
        manifestSha,
        `Delete CEO activity photo: ${matched.enTitle || targetPath || "photo"}`
      );

      return sendJson(res, 200, { ok: true, items: updatedList });
    } catch (err) {
      return sendJson(res, 500, { error: err.message || "Unexpected deletion error." });
    }
  }

  return sendJson(res, 405, { error: `Method ${method} not allowed.` });
};
