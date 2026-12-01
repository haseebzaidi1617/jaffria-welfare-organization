/**
 * Secure Admin Authentication Endpoint for Jaffria Welfare Organization.
 * Validates GitHub Personal Access Tokens server-side and issues an HttpOnly,
 * SameSite=Strict, AES-256-GCM encrypted session cookie.
 *
 * Supports:
 *   GET    /api/auth  -> checks current admin session (never exposes token)
 *   POST   /api/auth  -> logs in with { token } or logs out with { action: "logout" }
 *   DELETE /api/auth  -> logs out and clears session cookie
 */

const {
  SESSION_TTL_MS,
  sendJson,
  readBody,
  encryptSession,
  setSessionCookie,
  clearSessionCookie,
  verifyGitHubTokenWithRepo,
  requireAdminSession
} = require("./_auth");

module.exports = async function handler(req, res) {
  const method = (req.method || "GET").toUpperCase();

  if (method === "GET") {
    const auth = await requireAdminSession(req);
    if (!auth.valid) {
      if (auth.hasCookie) clearSessionCookie(req, res);
      return sendJson(res, 200, { authenticated: false });
    }
    return sendJson(res, 200, { authenticated: true, user: auth.user });
  }

  if (method === "DELETE") {
    clearSessionCookie(req, res);
    return sendJson(res, 200, { authenticated: false, loggedOut: true });
  }

  if (method === "POST") {
    try {
      const body = await readBody(req);
      if (body && body.action === "logout") {
        clearSessionCookie(req, res);
        return sendJson(res, 200, { authenticated: false, loggedOut: true });
      }

      const token = String((body && body.token) || "").trim();
      if (!token) {
        clearSessionCookie(req, res);
        return sendJson(res, 400, {
          authenticated: false,
          error: "GitHub Personal Access Token is required."
        });
      }

      const check = await verifyGitHubTokenWithRepo(token);
      if (!check.valid) {
        clearSessionCookie(req, res);
        return sendJson(res, check.status, {
          authenticated: false,
          error: check.error
        });
      }

      const sealed = encryptSession({
        token: check.token,
        user: check.user,
        exp: Date.now() + SESSION_TTL_MS
      });
      setSessionCookie(req, res, sealed);

      return sendJson(res, 200, {
        authenticated: true,
        user: check.user
      });
    } catch (err) {
      return sendJson(res, 400, {
        authenticated: false,
        error: err.message || "Invalid authentication request."
      });
    }
  }

  return sendJson(res, 405, { error: `Method ${method} not allowed.` });
};
