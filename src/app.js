const { routeRequest } = require("./routes");

function createAppHandler() {
  return async (req, res) => {
    await routeRequest(req, res);
  };
}

module.exports = { createAppHandler };
