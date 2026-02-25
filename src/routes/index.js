const { URL } = require("node:url");
const { getStatus } = require("../controllers/rootController");
const { getUsers, postUser } = require("../controllers/user/controller");
const { getLeads, postLead } = require("../controllers/lead/controller");
const { getServices, postService } = require("../controllers/service/controller");
const { getCart, postCart } = require("../controllers/cart/controller");
const { authenticateRequest } = require("../middlewares/auth");
const { sendJson } = require("../utils/http");

async function routeRequest(req, res) {
  const requestUrl = new URL(req.url, "http://localhost");
  const { method } = req;
  const { pathname } = requestUrl;

  if (!authenticateRequest(req, res)) {
    return;
  }

  if (method === "GET" && pathname === "/") {
    getStatus(req, res);
    return;
  }

  if (method === "GET" && pathname === "/users") {
    getUsers(req, res);
    return;
  }

  if (method === "POST" && pathname === "/users") {
    await postUser(req, res);
    return;
  }

  if (method === "GET" && pathname === "/leads") {
    getLeads(req, res);
    return;
  }

  if (method === "POST" && pathname === "/leads") {
    await postLead(req, res);
    return;
  }

  if (method === "GET" && pathname === "/services") {
    getServices(req, res);
    return;
  }

  if (method === "POST" && pathname === "/services") {
    await postService(req, res);
    return;
  }

  if (method === "GET" && pathname === "/cart") {
    getCart(req, res);
    return;
  }

  if (method === "POST" && pathname === "/cart") {
    await postCart(req, res);
    return;
  }

  sendJson(res, 404, { error: "Rota nao encontrada" });
}

module.exports = { routeRequest };
