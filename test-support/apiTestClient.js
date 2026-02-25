const { request } = require("node:http");
const { createHttpServer } = require("../src/server");
const { DEFAULT_TOKEN } = require("../src/middlewares/auth");

async function startTestServer(t) {
  const server = createHttpServer();
  await new Promise((resolve) => server.listen(0, resolve));
  t.after(() => server.close());
  return server;
}

function makeRequest(server, { method, path, body, headers }) {
  const address = server.address();
  const payload = body ? JSON.stringify(body) : null;

  return new Promise((resolve, reject) => {
    const baseHeaders = headers ? { ...headers } : {};
    if (payload) {
      baseHeaders["Content-Type"] = "application/json";
      baseHeaders["Content-Length"] = Buffer.byteLength(payload);
    }

    const req = request(
      {
        hostname: "127.0.0.1",
        port: address.port,
        path,
        method,
        headers: Object.keys(baseHeaders).length ? baseHeaders : undefined
      },
      (res) => {
        let responseBody = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => {
          responseBody += chunk;
        });
        res.on("end", () => {
          resolve({
            statusCode: res.statusCode,
            body: responseBody ? JSON.parse(responseBody) : null
          });
        });
      }
    );

    req.on("error", reject);
    if (payload) {
      req.write(payload);
    }
    req.end();
  });
}

function buildAuthHeaders() {
  return { Authorization: `Bearer ${DEFAULT_TOKEN}` };
}

module.exports = { startTestServer, makeRequest, buildAuthHeaders };
