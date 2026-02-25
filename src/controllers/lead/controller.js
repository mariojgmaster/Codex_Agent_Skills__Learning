// Baseado no template de controller da skill create-api-endpoint.
const { listLeads, createLead } = require("../../services/leadService");
const { sendJson, readJsonBody } = require("../../utils/http");

function getLeads(_req, res) {
  sendJson(res, 200, listLeads());
}

async function postLead(req, res) {
  try {
    const payload = await readJsonBody(req);
    const { name, email, source } = payload;

    if (!name || !email || !source) {
      sendJson(res, 400, { error: "Campos obrigatorios: name, email e source" });
      return;
    }

    const newLead = createLead({ name, email, source });
    sendJson(res, 201, newLead);
  } catch {
    sendJson(res, 400, { error: "Body precisa ser um JSON valido" });
  }
}

module.exports = { getLeads, postLead };
