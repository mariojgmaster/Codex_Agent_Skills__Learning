const services = [{ id: 1, name: "Instalacao", category: "Tecnico" }];
let nextId = 2;

function listServices() {
  return services;
}

function createService({ name, category }) {
  const newService = { id: nextId++, name, category };
  services.push(newService);
  return newService;
}

module.exports = { listServices, createService };
