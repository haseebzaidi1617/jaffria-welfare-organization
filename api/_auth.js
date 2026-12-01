const crypto = require("crypto");

const OWNER = process.env.GITHUB_OWNER || "haseebzaidi1617";
const REPO = process.env.GITHUB_REPO || "jaffria-welfare-organization";
const BRANCH = process.env.GITHUB_BRANCH || "main";
const COOKIE_NAME = "jwo_admin_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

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

function getEncryptionKey() {
  const secret =
    (process.env.SESSION_SECRET || "").trim() ||
    (process.env.GITHUB_TOKEN || "").trim() ||
    `jwo-session:${OWNER}/${REPO}:${BRANCH}`;
  return crypto.createHash("sha256").update(secret).digest();
}

function encryptSession(payload) {
  const key = getEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const json = Buffer.from(JSON.stringify(payload), "utf-8");
  const encrypted = Buffer.concat([cipher.update(json), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("base64url")}.${tag.toString("base64url")}.${encrypted.toString("base64url")}`;
}

function decryptSession(cookieValue) {
  if (!cookieValue || typeof cookieValue !== "string") return null;
  const parts = cookieValue.split(".");
  if (parts.length !== 3) return null;
  try {
    const key = getEncryptionKey();
    const iv = Buffer.from(parts[0], "base64url");
    const tag = Buffer.from(parts[1], "base64url");
    const data = Buffer.from(parts[2], "base64url");
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(data), decipher.final()]).toString("utf-8");
    const parsed = JSON.parse(decrypted);
    if (!parsed || !parsed.token || typeof parsed.exp !== "number" || parsed.exp <= Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const header = req && req.headers ? req.headers.cookie : "";
  const out = {};
  if (!header) return out;
  String(header)
    .split(";")
    .forEach((part) => {
      const idx = part.indexOf("=");
      if (idx === -1) return;
      const key = part.slice(0, idx).trim();
      const val = part.slice(idx + 1).trim();
      if (key) {
        try {
          out[key] = decodeURIComponent(val);
        } catch {
          out[key] = val;
        }
      }
    });
  return out;
}

function isSecureRequest(req) {
  const proto = req && req.headers ? String(req.headers["x-forwarded-proto"] || "").toLowerCase() : "";
  return proto === "https" || Boolean(req && req.socket && req.socket.encrypted);
}

function setSessionCookie(req, res, sessionTokenValue) {
  const maxAge = Math.floor(SESSION_TTL_MS / 1000);
  const secureFlag = isSecureRequest(req) ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=${encodeURIComponent(sessionTokenValue)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secureFlag}`
  );
}

function clearSessionCookie(req, res) {
  const secureFlag = isSecureRequest(req) ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secureFlag}`
  );
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf-8");
  return raw ? JSON.parse(raw) : {};
}

async function verifyGitHubTokenWithRepo(token) {
  const cleanToken = String(token || "").trim();
  if (!cleanToken) {
    return {
      valid: false,
      status: 401,
      error: "GitHub Personal Access Token is required."
    };
  }

  try {
    const resp = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}`, {
      headers: getHeaders(cleanToken)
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
    if (!repoInfo.permissions || repoInfo.permissions.push !== true) {
      return {
        valid: false,
        status: 403,
        error: "GitHub token does not have write/push permission for this repository."
      };
    }

    let user = { login: "admin", avatarUrl: "" };
    try {
      const userResp = await fetch("https://api.github.com/user", {
        headers: getHeaders(cleanToken)
      });
      if (userResp.ok) {
        const userInfo = await userResp.json();
        user = {
          login: userInfo.login || "admin",
          avatarUrl: userInfo.avatar_url || ""
        };
      }
    } catch {
      // Optional user profile lookup
    }

    return { valid: true, status: 200, token: cleanToken, user };
  } catch (err) {
    return { valid: false, status: 502, error: `Unable to reach GitHub API: ${err.message}` };
  }
}

async function requireAdminSession(req) {
  const cookies = parseCookies(req);
  const rawCookie = cookies[COOKIE_NAME];
  const session = decryptSession(rawCookie);

  if (!session) {
    return {
      valid: false,
      hasCookie: Boolean(rawCookie),
      status: 401,
      error: "Unauthorized. Admin authentication is required."
    };
  }

  const check = await verifyGitHubTokenWithRepo(session.token);
  if (!check.valid) {
    return {
      valid: false,
      hasCookie: true,
      status: check.status,
      error: check.error
    };
  }

  return {
    valid: true,
    status: 200,
    token: check.token,
    user: check.user || session.user || { login: "admin", avatarUrl: "" }
  };
}

module.exports = {
  OWNER,
  REPO,
  BRANCH,
  SESSION_TTL_MS,
  sendJson,
  getHeaders,
  readBody,
  encryptSession,
  setSessionCookie,
  clearSessionCookie,
  verifyGitHubTokenWithRepo,
  requireAdminSession
};
