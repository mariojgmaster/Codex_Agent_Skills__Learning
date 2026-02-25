const { describe, test } = require("node:test");
const assert = require("node:assert/strict");
const { startTestServer, makeRequest, buildAuthHeaders } = require("../test-support/apiTestClient");

describe("API - Auth", () => {
  test("GET /users sem JWT retorna 401", async (t) => {
    const server = await startTestServer(t);

    const response = await makeRequest(server, { method: "GET", path: "/users" });

    assert.equal(response.statusCode, 401);
    assert.equal(response.body.error, "Token JWT obrigatorio");
  });
});

describe("API - Users", () => {
  test("GET /users retorna lista de usuarios", async (t) => {
    const server = await startTestServer(t);

    const response = await makeRequest(server, {
      method: "GET",
      path: "/users",
      headers: buildAuthHeaders()
    });

    assert.equal(response.statusCode, 200);
    assert.ok(Array.isArray(response.body));
    assert.ok(response.body.length >= 1);
  });

  test("POST /users cria um novo usuario", async (t) => {
    const server = await startTestServer(t);

    const created = await makeRequest(server, {
      method: "POST",
      path: "/users",
      headers: buildAuthHeaders(),
      body: { name: "Mario", email: "mario@example.com" }
    });

    assert.equal(created.statusCode, 201);
    assert.equal(created.body.name, "Mario");
    assert.equal(created.body.email, "mario@example.com");
    assert.ok(Number.isInteger(created.body.id));
  });

  test("GET /leads retorna lista de leads", async (t) => {
    const server = await startTestServer(t);

    const response = await makeRequest(server, {
      method: "GET",
      path: "/leads",
      headers: buildAuthHeaders()
    });

    assert.equal(response.statusCode, 200);
    assert.ok(Array.isArray(response.body));
    assert.ok(response.body.length >= 1);
  });

  test("POST /leads cria um novo lead", async (t) => {
    const server = await startTestServer(t);

    const created = await makeRequest(server, {
      method: "POST",
      path: "/leads",
      headers: buildAuthHeaders(),
      body: { name: "Julia", email: "julia@example.com", source: "instagram" }
    });

    assert.equal(created.statusCode, 201);
    assert.equal(created.body.name, "Julia");
    assert.equal(created.body.email, "julia@example.com");
    assert.equal(created.body.source, "instagram");
    assert.ok(Number.isInteger(created.body.id));
  });
});

describe("API - Services", () => {
  test("GET /services retorna lista de servicos", async (t) => {
    const server = await startTestServer(t);

    const response = await makeRequest(server, {
      method: "GET",
      path: "/services",
      headers: buildAuthHeaders()
    });

    assert.equal(response.statusCode, 200);
    assert.ok(Array.isArray(response.body));
    assert.ok(response.body.length >= 1);
  });

  test("POST /services cria um novo servico", async (t) => {
    const server = await startTestServer(t);

    const created = await makeRequest(server, {
      method: "POST",
      path: "/services",
      headers: buildAuthHeaders(),
      body: { name: "Consultoria", category: "Negocios" }
    });

    assert.equal(created.statusCode, 201);
    assert.equal(created.body.name, "Consultoria");
    assert.equal(created.body.category, "Negocios");
    assert.ok(Number.isInteger(created.body.id));
  });
});

describe("API - Cart", () => {
  test("GET /cart retorna resumo do carrinho", async (t) => {
    const server = await startTestServer(t);

    const response = await makeRequest(server, {
      method: "GET",
      path: "/cart",
      headers: buildAuthHeaders()
    });

    assert.equal(response.statusCode, 200);
    assert.ok(Array.isArray(response.body.items));
    assert.equal(typeof response.body.total, "number");
  });

  test("POST /cart cria item no carrinho", async (t) => {
    const server = await startTestServer(t);

    const created = await makeRequest(server, {
      method: "POST",
      path: "/cart",
      headers: buildAuthHeaders(),
      body: { productName: "Teclado", quantity: 2, price: 120.5 }
    });

    assert.equal(created.statusCode, 201);
    assert.equal(created.body.productName, "Teclado");
    assert.equal(created.body.quantity, 2);
    assert.equal(created.body.price, 120.5);
    assert.ok(Number.isInteger(created.body.id));
  });
});
