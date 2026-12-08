"""
Local / Standalone Secure Server for Jaffria Welfare Organization Website.
Serves static files and provides the /api/gallery backend endpoints using
GITHUB_TOKEN stored in server-side environment variables (or local .env).
Usage:
    set GITHUB_TOKEN=ghp_...
    python server.py
"""

import base64
import hashlib
import hmac
import http.server
import json
import os
import re
import secrets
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


COOKIE_NAME = "jwo_admin_session"
SESSION_TTL_SEC = 8 * 60 * 60


def _session_key():
    secret = (
        os.environ.get("SESSION_SECRET", "").strip()
        or os.environ.get("GITHUB_TOKEN", "").strip()
        or f"jwo-session:{OWNER}/{REPO}:{BRANCH}"
    )
    return hashlib.sha256(secret.encode("utf-8")).digest()


def seal_session(payload):
    key = _session_key()
    raw = json.dumps(payload).encode("utf-8")
    nonce = secrets.token_bytes(16)
    stream = hashlib.sha256(key + nonce).digest()
    encrypted = bytes(b ^ stream[i % len(stream)] if i < len(stream) else b ^ hashlib.sha256(key + nonce + (i // 32).to_bytes(4, "big")).digest()[i % 32] for i, b in enumerate(raw))
    mac = hmac.new(key, nonce + encrypted, hashlib.sha256).digest()
    return ".".join(base64.urlsafe_b64encode(p).decode("ascii").rstrip("=") for p in (nonce, mac, encrypted))


def unseal_session(cookie_val):
    if not cookie_val or "." not in cookie_val:
        return None
    parts = cookie_val.split(".")
    if len(parts) != 3:
        return None
    try:
        def b64d(s):
            return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))

        nonce, mac, encrypted = b64d(parts[0]), b64d(parts[1]), b64d(parts[2])
        key = _session_key()
        expected_mac = hmac.new(key, nonce + encrypted, hashlib.sha256).digest()
        if not hmac.compare_digest(mac, expected_mac):
            return None
        decrypted = bytes(
            b ^ hashlib.sha256(key + nonce + ((i // 32).to_bytes(4, "big") if i >= 32 else b"")).digest()[i % 32]
            for i, b in enumerate(encrypted)
        )
        parsed = json.loads(decrypted.decode("utf-8"))
        if not parsed or not parsed.get("token") or parsed.get("exp", 0) <= time.time():
            return None
        return parsed
    except Exception:
        return None


def parse_cookies(headers):
    raw = headers.get("Cookie") or ""
    out = {}
    for part in raw.split(";"):
        if "=" not in part:
            continue
        k, v = part.split("=", 1)
        k = k.strip()
        if k:
            out[k] = urllib.parse.unquote(v.strip())
    return out


def verify_github_token_with_repo(token):
    clean_token = str(token or "").strip()
    if not clean_token:
        return False, 401, "GitHub Personal Access Token is required.", None

    status, info = github_request(f"https://api.github.com/repos/{OWNER}/{REPO}", token=clean_token)
    if status == 401:
        return False, 401, "GitHub token is invalid or expired.", None
    if status == 403:
        return False, 403, "GitHub token lacks permission or API rate limit exceeded.", None
    if status != 200:
        return False, status, info.get("message") or f"GitHub verification failed ({status}).", None

    perms = info.get("permissions") or {}
    if perms.get("push") is not True:
        return False, 403, "GitHub token does not have write/push permission for this repository.", None

    user = {"login": "admin", "avatarUrl": ""}
    u_status, u_info = github_request("https://api.github.com/user", token=clean_token)
    if u_status == 200 and isinstance(u_info, dict):
        user = {"login": u_info.get("login") or "admin", "avatarUrl": u_info.get("avatar_url") or ""}

    return True, 200, clean_token, user


def require_admin_session(headers):
    cookies = parse_cookies(headers)
    raw = cookies.get(COOKIE_NAME)
    session = unseal_session(raw)
    if not session:
        return False, 401, "Unauthorized. Admin authentication is required.", None, bool(raw)
    ok, status, token_or_err, user = verify_github_token_with_repo(session.get("token"))
    if not ok:
        return False, status, token_or_err, None, True
    return True, 200, token_or_err, user or session.get("user"), True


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
        "tagEn": raw_tag_en or "Admin Update",
        "tagUr": raw_tag_ur or "ایڈمن اپڈیٹ",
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
    def send_json(self, status, payload, extra_headers=None):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _session_cookie_header(self, val, max_age=SESSION_TTL_SEC):
        encoded = urllib.parse.quote(val, safe="")
        return f"{COOKIE_NAME}={encoded}; Path=/; HttpOnly; SameSite=Strict; Max-Age={max_age}"

    def _clear_cookie_headers(self):
        return {"Set-Cookie": f"{COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0"}

    def read_json_body(self):
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/auth":
            ok, _, _, user, has_cookie = require_admin_session(self.headers)
            if not ok:
                headers = self._clear_cookie_headers() if has_cookie else None
                return self.send_json(200, {"authenticated": False}, headers)
            return self.send_json(200, {"authenticated": True, "user": user})

        if parsed.path != "/api/gallery":
            return super().do_GET()

        qs = urllib.parse.parse_qs(parsed.query)
        action = (qs.get("action") or [None])[0]
        if action == "validate":
            ok, status, detail, user, _ = require_admin_session(self.headers)
            if not ok:
                return self.send_json(status, {"valid": False, "error": detail})
            return self.send_json(200, {"valid": True, "user": user})

        try:
            token = os.environ.get("GITHUB_TOKEN", "").strip() or None
            items, _ = fetch_gallery_json(token)
            return self.send_json(200, {"items": items})
        except Exception as exc:
            return self.send_json(502, {"error": str(exc)})

    def do_POST(self):
        path = urllib.parse.urlparse(self.path).path
        if path == "/api/auth":
            try:
                body = self.read_json_body()
                if body.get("action") == "logout":
                    return self.send_json(200, {"authenticated": False, "loggedOut": True}, self._clear_cookie_headers())
                token = str(body.get("token") or "").strip()
                if not token:
                    return self.send_json(400, {"authenticated": False, "error": "GitHub Personal Access Token is required."}, self._clear_cookie_headers())
                ok, status, token_or_err, user = verify_github_token_with_repo(token)
                if not ok:
                    return self.send_json(status, {"authenticated": False, "error": token_or_err}, self._clear_cookie_headers())
                sealed = seal_session({"token": token_or_err, "user": user, "exp": time.time() + SESSION_TTL_SEC})
                return self.send_json(200, {"authenticated": True, "user": user}, {"Set-Cookie": self._session_cookie_header(sealed)})
            except Exception as exc:
                return self.send_json(400, {"authenticated": False, "error": str(exc)})

        if path != "/api/gallery":
            return self.send_json(404, {"error": "Not found"})

        ok, status, token_or_err, _, _ = require_admin_session(self.headers)
        if not ok:
            return self.send_json(status, {"error": token_or_err})
        token = token_or_err

        try:
            body = self.read_json_body()
            files = body.get("files") if isinstance(body.get("files"), list) else []
            if not files:
                return self.send_json(400, {"error": "Please select at least one image to upload."})

            requested_event_id = str(body.get("eventId") or "").strip()
            current_list, manifest_sha = fetch_gallery_json(token)

            if requested_event_id:
                existing_evt = next((i for i in current_list if i.get("eventId") == requested_event_id), None)
                if not existing_evt:
                    return self.send_json(404, {"error": "Selected event album was not found."})
                meta = {
                    "eventId": existing_evt["eventId"],
                    "eventDate": str(existing_evt.get("eventDate") or "").strip() or time.strftime("%Y-%m-%d", time.gmtime()),
                    "enTitle": existing_evt.get("eventEnTitle") or existing_evt.get("enTitle"),
                    "urTitle": existing_evt.get("eventUrTitle") or existing_evt.get("urTitle"),
                    "enDesc": existing_evt.get("eventEnDesc") or existing_evt.get("enDesc"),
                    "urDesc": existing_evt.get("eventUrDesc") or existing_evt.get("urDesc"),
                    "tagEn": existing_evt.get("tagEn") or "Admin Update",
                    "tagUr": existing_evt.get("tagUr") or "ایڈمن اپڈیٹ",
                }
            else:
                meta_ok, meta_err, meta = validate_bilingual_meta(body)
                if not meta_ok:
                    return self.send_json(400, {"error": meta_err})
                meta["eventId"] = ""
                meta["eventDate"] = str(body.get("eventDate") or "").strip() or time.strftime("%Y-%m-%d", time.gmtime())

            cleaned_files = []
            for idx, f in enumerate(files):
                clean_b64 = re.sub(r"^data:[^;]+;base64,", "", str(f.get("base64") or "")).strip()
                if not clean_b64:
                    return self.send_json(400, {"error": f"Invalid image payload for file #{idx + 1}."})
                cleaned_files.append({
                    "name": f.get("name"),
                    "contentType": f.get("contentType"),
                    "clean_b64": clean_b64,
                    "captionEn": str(f.get("captionEn") or "").strip(),
                    "captionUr": str(f.get("captionUr") or "").strip(),
                })

            newly_added = []
            base_ts = int(time.time() * 1000)
            slug = slugify(meta["enTitle"] or "activity")
            final_event_id = meta["eventId"] or f"evt-{base_ts}-{slug}"

            for idx, f in enumerate(cleaned_files):
                ext = resolve_extension(f.get("name"), f.get("contentType"))
                file_name = f"{base_ts}-{idx + 1}-{slug}.{ext}"
                repo_path = f"{IMAGES_DIR}/{file_name}"

                put_url = f"https://api.github.com/repos/{OWNER}/{REPO}/contents/{repo_path}"
                put_status, put_resp = github_request(
                    put_url,
                    method="PUT",
                    token=token,
                    payload={
                        "message": f"Admin gallery upload: {file_name}",
                        "content": f["clean_b64"],
                        "branch": BRANCH,
                    },
                )
                if put_status not in (200, 201):
                    return self.send_json(
                        put_status,
                        {"error": put_resp.get("message") or f"GitHub image upload failed for {file_name} ({put_status})."},
                    )

                en_label = f["captionEn"] or (f"{meta['enTitle']} ({idx + 1})" if len(cleaned_files) > 1 else meta["enTitle"])
                ur_label = f["captionUr"] or (f"{meta['urTitle']} ({idx + 1})" if len(cleaned_files) > 1 else meta["urTitle"])
                newly_added.append(
                    {
                        "id": f"{base_ts}-{idx + 1}",
                        "eventId": final_event_id,
                        "eventDate": meta["eventDate"],
                        "eventEnTitle": meta["enTitle"],
                        "eventUrTitle": meta["urTitle"],
                        "eventEnDesc": meta["enDesc"],
                        "eventUrDesc": meta["urDesc"],
                        "captionEn": f["captionEn"],
                        "captionUr": f["captionUr"],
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
            save_gallery_json(token, updated_list, manifest_sha, f"Publish {len(newly_added)} photo(s) to event: {meta['enTitle']}")
            return self.send_json(200, {"ok": True, "uploadedCount": len(newly_added), "eventId": final_event_id, "items": updated_list})
        except Exception as exc:
            return self.send_json(500, {"error": str(exc)})

    def _handle_update(self):
        if urllib.parse.urlparse(self.path).path != "/api/gallery":
            return self.send_json(404, {"error": "Not found"})

        ok, status, token_or_err, _, _ = require_admin_session(self.headers)
        if not ok:
            return self.send_json(status, {"error": token_or_err})
        token = token_or_err

        try:
            body = self.read_json_body()
            meta_ok, meta_err, meta = validate_bilingual_meta(body)
            if not meta_ok:
                return self.send_json(400, {"error": meta_err})
            event_date = str(body.get("eventDate") or "").strip()

            current_list, manifest_sha = fetch_gallery_json(token)
            if body.get("mode") == "event" and body.get("eventId"):
                target_event_id = str(body.get("eventId")).strip()
                if not any(i.get("eventId") == target_event_id for i in current_list):
                    return self.send_json(404, {"error": "Selected event album was not found."})
                updated_list = []
                for item in current_list:
                    if item.get("eventId") == target_event_id:
                        copy_item = dict(item)
                        copy_item.update({
                            "eventDate": event_date or copy_item.get("eventDate") or "",
                            "eventEnTitle": meta["enTitle"],
                            "eventUrTitle": meta["urTitle"],
                            "eventEnDesc": meta["enDesc"],
                            "eventUrDesc": meta["urDesc"],
                            "tagEn": meta["tagEn"],
                            "tagUr": meta["tagUr"],
                            "enDesc": meta["enDesc"],
                            "urDesc": meta["urDesc"],
                            "updatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                        })
                        updated_list.append(copy_item)
                    else:
                        updated_list.append(item)
                save_gallery_json(token, updated_list, manifest_sha, f"Update event details: {meta['enTitle']}")
                return self.send_json(200, {"ok": True, "eventId": target_event_id, "items": updated_list})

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
                    "captionEn": str(body.get("captionEn") if body.get("captionEn") is not None else (existing.get("captionEn") or "")).strip(),
                    "captionUr": str(body.get("captionUr") if body.get("captionUr") is not None else (existing.get("captionUr") or "")).strip(),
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
        path = urllib.parse.urlparse(self.path).path
        if path == "/api/auth":
            return self.send_json(200, {"authenticated": False, "loggedOut": True}, self._clear_cookie_headers())
        if path != "/api/gallery":
            return self.send_json(404, {"error": "Not found"})

        ok, status, token_or_err, _, _ = require_admin_session(self.headers)
        if not ok:
            return self.send_json(status, {"error": token_or_err})
        token = token_or_err

        try:
            body = self.read_json_body()
            current_list, manifest_sha = fetch_gallery_json(token)

            def resolve_target_path(item, explicit=""):
                p = str(explicit or "").strip()
                if not p and item and item.get("path"):
                    p = item["path"]
                elif not p and item and item.get("src"):
                    marker = f"/{IMAGES_DIR}/"
                    idx = item["src"].find(marker)
                    if idx != -1:
                        p = item["src"][idx + 1 :].split("?")[0]
                return p

            def delete_github_image(target_path):
                if not target_path:
                    return
                if not target_path.startswith(f"{IMAGES_DIR}/") or ".." in target_path:
                    raise ValueError("Invalid image path.")
                meta_url = f"https://api.github.com/repos/{OWNER}/{REPO}/contents/{target_path}?ref={BRANCH}"
                meta_status, meta = github_request(meta_url, token=token)
                if meta_status == 200 and meta.get("sha"):
                    del_url = f"https://api.github.com/repos/{OWNER}/{REPO}/contents/{target_path}"
                    del_status, del_resp = github_request(
                        del_url,
                        method="DELETE",
                        token=token,
                        payload={
                            "message": f"Delete Admin gallery image: {target_path}",
                            "sha": meta["sha"],
                            "branch": BRANCH,
                        },
                    )
                    if del_status not in (200, 404):
                        raise RuntimeError(del_resp.get("message") or f"Failed to delete image file ({del_status}).")

            if body.get("mode") == "event" and body.get("eventId"):
                target_event_id = str(body.get("eventId")).strip()
                event_items = [i for i in current_list if i.get("eventId") == target_event_id]
                if not event_items:
                    return self.send_json(404, {"error": "Selected event album was not found."})
                for item in event_items:
                    delete_github_image(resolve_target_path(item))
                updated_list = [i for i in current_list if i.get("eventId") != target_event_id]
                save_gallery_json(token, updated_list, manifest_sha, f"Delete event album: {event_items[0].get('eventEnTitle') or target_event_id}")
                return self.send_json(200, {"ok": True, "items": updated_list})

            match_idx = find_gallery_index(current_list, body)
            matched = current_list[match_idx] if match_idx != -1 else None
            if not matched:
                return self.send_json(404, {"error": "Selected image was not found in the gallery."})

            target_path = resolve_target_path(matched, body.get("path"))
            delete_github_image(target_path)

            updated_list = [item for item in current_list if item is not matched]
            save_gallery_json(token, updated_list, manifest_sha, f"Delete Admin activity photo: {matched.get('enTitle') or target_path}")
            return self.send_json(200, {"ok": True, "items": updated_list})
        except Exception as exc:
            return self.send_json(500, {"error": str(exc)})


if __name__ == "__main__":
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("0.0.0.0", PORT), AppHandler) as httpd:
        print(f"Serving Jaffria Welfare Organization at http://localhost:{PORT}")
        httpd.serve_forever()
