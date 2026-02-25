// Baseado no template de controller da skill create-api-endpoint.
const { getCartSummary, createCartItem } = require("../../services/cartService");
const { sendJson, readJsonBody } = require("../../utils/http");

function getCart(_req, res) {
  sendJson(res, 200, getCartSummary());
}

async function postCart(req, res) {
  try {
    const payload = await readJsonBody(req);
    const { productName, quantity, price } = payload;

    if (!productName || !quantity || !price) {
      sendJson(res, 400, { error: "Campos obrigatorios: productName, quantity e price" });
      return;
    }

    if (!Number.isInteger(quantity) || quantity <= 0 || typeof price !== "number" || price <= 0) {
      sendJson(res, 400, { error: "quantity e price devem ser numeros positivos" });
      return;
    }

    const newItem = createCartItem({ productName, quantity, price });
    sendJson(res, 201, newItem);
  } catch {
    sendJson(res, 400, { error: "Body precisa ser um JSON valido" });
  }
}

module.exports = { getCart, postCart };
