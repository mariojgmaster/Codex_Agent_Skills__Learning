const { createHttpServer } = require("./server");

const PORT = Number(process.env.PORT) || 3000;

createHttpServer().listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
