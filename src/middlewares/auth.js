const { sendJson } = require("../utils/http");

const DEFAULT_TOKEN = "dev-token";

function authenticateRequest(req, res) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    sendJson(res, 401, { error: "Token JWT obrigatorio" });
    return false;
  }

  const [scheme, token] = authHeader.split(" ");
  const expectedToken = process.env.JWT_TOKEN || DEFAULT_TOKEN;

  if (scheme !== "Bearer" || token !== expectedToken) {
    sendJson(res, 401, { error: "Token JWT invalido" });
    return false;
  }

  return true;
}

module.exports = { authenticateRequest, DEFAULT_TOKEN };
