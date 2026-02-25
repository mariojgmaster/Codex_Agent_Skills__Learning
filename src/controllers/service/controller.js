// Baseado no template de controller da skill create-api-endpoint.
const { listServices, createService } = require("../../services/serviceService");
const { sendJson, readJsonBody } = require("../../utils/http");

function getServices(_req, res) {
  sendJson(res, 200, listServices());
}

async function postService(req, res) {
  try {
    const payload = await readJsonBody(req);
    const { name, category } = payload;

    if (!name || !category) {
      sendJson(res, 400, { error: "Campos obrigatorios: name e category" });
      return;
    }

    const newService = createService({ name, category });
    sendJson(res, 201, newService);
  } catch {
    sendJson(res, 400, { error: "Body precisa ser um JSON valido" });
  }
}

module.exports = { getServices, postService };
