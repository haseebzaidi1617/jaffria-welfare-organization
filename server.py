"""
Local / Standalone Secure Server for Jaffria Welfare Organization Website.
Serves static files and provides the /api/gallery backend endpoints using
GITHUB_TOKEN stored in server-side environment variables (or local .env).
Usage:
    set GITHUB_TOKEN=ghp_...
    python server.py
"""

import base64
import http.server
import json
import os
import re
import socketserver
import time
import urllib.error
import urllib.parse
import urllib.request


def load_dotenv(path=".env"):
    if not os.path.exists(path):
        return
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, val = line.split("=", 1)
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            if key and key not in os.environ:
                os.environ[key] = val


load_dotenv()

OWNER = os.environ.get("GITHUB_OWNER", "haseebzaidi1617")
REPO = os.environ.get("GITHUB_REPO", "jaffria-welfare-organization")
BRANCH = os.environ.get("GITHUB_BRANCH", "main")
PORT = int(os.environ.get("PORT", "8080"))
GALLERY_JSON_PATH = "data/ceo-gallery.json"
IMAGES_DIR = "assets/images/activities"


def github_headers(token=None):
    headers = {
        "Accept": "application/vnd.github+json",
        "Content-Type": "application/json",
        "User-Agent": "Jaffria-Welfare-Org-App",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    return headers


def github_request(url, method="GET", token=None, payload=None):
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(url, data=data, headers=github_headers(token), method=method)
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            raw = resp.read().decode("utf-8")
            return resp.status, (json.loads(raw) if raw else {})
    except urllib.error.HTTPError as e:
        raw = e.read().decode("utf-8", errors="replace")
        try:
            body = json.loads(raw)
        except Exception:
            body = {"message": raw or str(e)}
        return e.code, body
    except urllib.error.URLError as e:
        return 502, {"message": f"Unable to reach GitHub API: {e.reason}"}


def get_request_token(req_headers=None):
    env_token = os.environ.get("GITHUB_TOKEN", "").strip()
    if env_token:
        return env_token, "server"
    if req_headers:
        user_token = (req_headers.get("X-GitHub-Token") or "").strip()
        if user_token:
            return user_token, "user"
    return "", "none"


def validate_github_token(req_headers=None):
    token, source = get_request_token(req_headers)
    if not token:
        return False, 401, "GitHub token is required. Enter your GitHub Personal Access Token below or configure GITHUB_TOKEN on the server.", source

    status, info = github_request(f"https://api.github.com/repos/{OWNER}/{REPO}", token=token)
    if status == 401:
        return False, 401, "GitHub token is invalid or expired.", source
    if status == 403:
        return False, 403, "GitHub token lacks permission or API rate limit exceeded.", source
    if status != 200:
        return False, status, info.get("message") or f"GitHub verification failed ({status}).", source

    perms = info.get("permissions") or {}
    if perms.get("push") is False:
        return False, 403, "GitHub token does not have write/push permission for this repository.", source

    return True, 200, token, source


def fetch_gallery_json(token=None):
    url = f"https://api.github.com/repos/{OWNER}/{REPO}/contents/{GALLERY_JSON_PATH}?ref={BRANCH}"
    status, meta = github_request(url, token=token)
    if status == 404:
        return [], None
    if status != 200:
        raise RuntimeError(meta.get("message") or f"Failed to read gallery manifest ({status})")

    decoded = base64.b64decode(meta.get("content", "")).decode("utf-8")
    try:
        parsed = json.loads(decoded)
        items = parsed if isinstance(parsed, list) else []
    except Exception:
        items = []
    return items, meta.get("sha")


def save_gallery_json(token, items, sha, commit_message):
    url = f"https://api.github.com/repos/{OWNER}/{REPO}/contents/{GALLERY_JSON_PATH}"
    encoded = base64.b64encode(json.dumps(items, indent=2, ensure_ascii=False).encode("utf-8")).decode("ascii")
    payload = {
        "message": commit_message,
        "content": encoded,
        "branch": BRANCH,
    }
    if sha:
        payload["sha"] = sha
    status, resp = github_request(url, method="PUT", token=token, payload=payload)
    if status not in (200, 201):
        raise RuntimeError(resp.get("message") or f"Failed to update gallery manifest ({status})")


def resolve_extension(name, content_type):
    mime_map = {
        "image/jpeg": "jpg",
        "image/jpg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif",
        "image/heic": "heic",
        "image/heif": "heif",
    }
    ct = (content_type or "").lower().strip()
    if ct in mime_map:
        return mime_map[ct]
    m = re.search(r"\.([a-z0-9]{2,5})$", (name or "").lower())
    return m.group(1) if m else "jpg"


def slugify(text):
    s = re.sub(r"[^a-z0-9]+", "-", (text or "activity").lower()).strip("-")
    return (s[:32] or "activity")


def validate_bilingual_meta(body):
    en_title = str(body.get("enTitle") or "").strip()
    ur_title = str(body.get("urTitle") or "").strip()
    en_desc = str(body.get("enDesc") or "").strip()
    ur_desc = str(body.get("urDesc") or "").strip()
    raw_tag_en = str(body.get("tagEn") or "").strip()
    raw_tag_ur = str(body.get("tagUr") or "").strip()

    if not en_title or not ur_title:
        return False, "Both English Title and Urdu Title are required.", None
    if not en_desc or not ur_desc:
        return False, "Both English Description and Urdu Description are required.", None
    if (raw_tag_en and not raw_tag_ur) or (not raw_tag_en and raw_tag_ur):
        return False, "Please enter both English and Urdu Category Tags (or leave both blank for default).", None

    return True, None, {
        "enTitle": en_title,
        "urTitle": ur_title,
        "enDesc": en_desc,
        "urDesc": ur_desc,
        "tagEn": raw_tag_en or "CEO Update",
        "tagUr": raw_tag_ur or "سی ای او اپڈیٹ",
    }


def find_gallery_index(items, target):
    target_id = str(target.get("id") or "").strip()
    target_src = str(target.get("src") or "").strip()
    target_path = str(target.get("path") or "").strip()
    for idx, item in enumerate(items):
        if (
            (target_id and item.get("id") == target_id)
            or (target_src and item.get("src") == target_src)
            or (target_path and item.get("path") == target_path)
        ):
            return idx
    return -1


class AppHandler(http.server.SimpleHTTPRequestHandler):
    def send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_json_body(self):
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path != "/api/gallery":
            return super().do_GET()

        qs = urllib.parse.parse_qs(parsed.query)
        action = (qs.get("action") or [None])[0]
        if action == "validate":
            valid, status, detail, source = validate_github_token(self.headers)
            if not valid:
                return self.send_json(status, {"valid": False, "error": detail})
            return self.send_json(200, {"valid": True, "source": source})

        try:
            token = os.environ.get("GITHUB_TOKEN", "").strip() or None
            items, _ = fetch_gallery_json(token)
            return self.send_json(200, {"items": items})
        except Exception as exc:
            return self.send_json(502, {"error": str(exc)})

    def do_POST(self):
        if urllib.parse.urlparse(self.path).path != "/api/gallery":
            return self.send_json(404, {"error": "Not found"})

        valid, status, token_or_err, _ = validate_github_token(self.headers)
        if not valid:
            return self.send_json(status, {"error": token_or_err})
        token = token_or_err

        try:
            body = self.read_json_body()
            files = body.get("files") if isinstance(body.get("files"), list) else []
            if not files:
                return self.send_json(400, {"error": "Please select at least one image to upload."})

            meta_ok, meta_err, meta = validate_bilingual_meta(body)
            if not meta_ok:
                return self.send_json(400, {"error": meta_err})

            cleaned_files = []
            for idx, f in enumerate(files):
                clean_b64 = re.sub(r"^data:[^;]+;base64,", "", str(f.get("base64") or "")).strip()
                if not clean_b64:
                    return self.send_json(400, {"error": f"Invalid image payload for file #{idx + 1}."})
                cleaned_files.append({
                    "name": f.get("name"),
                    "contentType": f.get("contentType"),
                    "clean_b64": clean_b64,
                })

            current_list, manifest_sha = fetch_gallery_json(token)
            newly_added = []
            base_ts = int(time.time() * 1000)

            for idx, f in enumerate(cleaned_files):
                ext = resolve_extension(f.get("name"), f.get("contentType"))
                slug = slugify(meta["enTitle"] or f.get("name") or "activity")
                file_name = f"{base_ts}-{idx + 1}-{slug}.{ext}"
                repo_path = f"{IMAGES_DIR}/{file_name}"

                put_url = f"https://api.github.com/repos/{OWNER}/{REPO}/contents/{repo_path}"
                put_status, put_resp = github_request(
                    put_url,
                    method="PUT",
                    token=token,
                    payload={
                        "message": f"CEO gallery upload: {file_name}",
                        "content": f["clean_b64"],
                        "branch": BRANCH,
                    },
                )
                if put_status not in (200, 201):
                    return self.send_json(
                        put_status,
                        {"error": put_resp.get("message") or f"GitHub image upload failed for {file_name} ({put_status})."},
                    )

                en_label = f"{meta['enTitle']} ({idx + 1})" if len(cleaned_files) > 1 else meta["enTitle"]
                ur_label = f"{meta['urTitle']} ({idx + 1})" if len(cleaned_files) > 1 else meta["urTitle"]
                newly_added.append(
                    {
                        "id": f"{base_ts}-{idx + 1}",
                        "path": repo_path,
                        "src": f"https://raw.githubusercontent.com/{OWNER}/{REPO}/{BRANCH}/{repo_path}",
                        "tagEn": meta["tagEn"],
                        "tagUr": meta["tagUr"],
                        "enTitle": en_label,
                        "urTitle": ur_label,
                        "enDesc": meta["enDesc"],
                        "urDesc": meta["urDesc"],
                        "publishedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                    }
                )

            updated_list = list(reversed(newly_added)) + current_list
            save_gallery_json(token, updated_list, manifest_sha, f"Publish {len(newly_added)} bilingual CEO activity photo(s)")
            return self.send_json(200, {"ok": True, "uploadedCount": len(newly_added), "items": updated_list})
        except Exception as exc:
            return self.send_json(500, {"error": str(exc)})

    def _handle_update(self):
        if urllib.parse.urlparse(self.path).path != "/api/gallery":
            return self.send_json(404, {"error": "Not found"})

        valid, status, token_or_err, _ = validate_github_token(self.headers)
        if not valid:
            return self.send_json(status, {"error": token_or_err})
        token = token_or_err

        try:
            body = self.read_json_body()
            meta_ok, meta_err, meta = validate_bilingual_meta(body)
            if not meta_ok:
                return self.send_json(400, {"error": meta_err})

            current_list, manifest_sha = fetch_gallery_json(token)
            match_idx = find_gallery_index(current_list, body)
            if match_idx == -1:
                return self.send_json(404, {"error": "Selected gallery record was not found."})

            existing = dict(current_list[match_idx])
            existing.update(
                {
                    "tagEn": meta["tagEn"],
                    "tagUr": meta["tagUr"],
                    "enTitle": meta["enTitle"],
                    "urTitle": meta["urTitle"],
                    "enDesc": meta["enDesc"],
                    "urDesc": meta["urDesc"],
                    "updatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                }
            )
            updated_list = [existing if idx == match_idx else item for idx, item in enumerate(current_list)]
            save_gallery_json(token, updated_list, manifest_sha, f"Update bilingual details: {existing['enTitle']}")
            return self.send_json(200, {"ok": True, "item": existing, "items": updated_list})
        except Exception as exc:
            return self.send_json(500, {"error": str(exc)})

    def do_PUT(self):
        return self._handle_update()

    def do_PATCH(self):
        return self._handle_update()

    def do_DELETE(self):
        if urllib.parse.urlparse(self.path).path != "/api/gallery":
            return self.send_json(404, {"error": "Not found"})

        valid, status, token_or_err, _ = validate_github_token(self.headers)
        if not valid:
            return self.send_json(status, {"error": token_or_err})
        token = token_or_err

        try:
            body = self.read_json_body()
            target_path = str(body.get("path") or "").strip()

            current_list, manifest_sha = fetch_gallery_json(token)
            match_idx = find_gallery_index(current_list, body)
            matched = current_list[match_idx] if match_idx != -1 else None
            if not matched:
                return self.send_json(404, {"error": "Selected image was not found in the gallery."})

            if not target_path and matched.get("path"):
                target_path = matched["path"]
            elif not target_path and matched.get("src"):
                marker = f"/{IMAGES_DIR}/"
                idx = matched["src"].find(marker)
                if idx != -1:
                    target_path = matched["src"][idx + 1 :].split("?")[0]

            if target_path:
                if not target_path.startswith(f"{IMAGES_DIR}/") or ".." in target_path:
                    return self.send_json(400, {"error": "Invalid image path."})

                meta_url = f"https://api.github.com/repos/{OWNER}/{REPO}/contents/{target_path}?ref={BRANCH}"
                meta_status, meta = github_request(meta_url, token=token)
                if meta_status == 200 and meta.get("sha"):
                    del_url = f"https://api.github.com/repos/{OWNER}/{REPO}/contents/{target_path}"
                    del_status, del_resp = github_request(
                        del_url,
                        method="DELETE",
                        token=token,
                        payload={
                            "message": f"Delete CEO gallery image: {target_path}",
                            "sha": meta["sha"],
                            "branch": BRANCH,
                        },
                    )
                    if del_status not in (200, 404):
                        return self.send_json(
                            del_status,
                            {"error": del_resp.get("message") or f"Failed to delete image file ({del_status})."},
                        )

            updated_list = [item for item in current_list if item is not matched]
            save_gallery_json(token, updated_list, manifest_sha, f"Delete CEO activity photo: {matched.get('enTitle') or target_path}")
            return self.send_json(200, {"ok": True, "items": updated_list})
        except Exception as exc:
            return self.send_json(500, {"error": str(exc)})


if __name__ == "__main__":
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("0.0.0.0", PORT), AppHandler) as httpd:
        print(f"Serving Jaffria Welfare Organization at http://localhost:{PORT}")
        httpd.serve_forever()
