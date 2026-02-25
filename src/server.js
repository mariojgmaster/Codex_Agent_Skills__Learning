const { createServer } = require("node:http");
const { createAppHandler } = require("./app");

function createHttpServer() {
  return createServer(createAppHandler());
}

module.exports = { createHttpServer };
