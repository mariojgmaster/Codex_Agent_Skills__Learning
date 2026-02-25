// Baseado no template de controller da skill create-api-endpoint.
const { listUsers, createUser } = require("../../services/userService");
const { sendJson, readJsonBody } = require("../../utils/http");

function getUsers(_req, res) {
  sendJson(res, 200, listUsers());
}

async function postUser(req, res) {
  try {
    const payload = await readJsonBody(req);
    const { name, email } = payload;

    if (!name || !email) {
      sendJson(res, 400, { error: "Campos obrigatorios: name e email" });
      return;
    }

    const newUser = createUser({ name, email });
    sendJson(res, 201, newUser);
  } catch {
    sendJson(res, 400, { error: "Body precisa ser um JSON valido" });
  }
}

module.exports = { getUsers, postUser };
