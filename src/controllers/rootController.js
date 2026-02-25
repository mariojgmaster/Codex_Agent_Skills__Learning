const { sendJson } = require("../utils/http");

function getStatus(_req, res) {
  sendJson(res, 200, { message: "API de usuarios ativa" });
}

module.exports = { getStatus };
