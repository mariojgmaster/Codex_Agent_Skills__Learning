const leads = [{ id: 1, name: "Carlos", email: "carlos@example.com", source: "landing-page" }];
let nextId = 2;

function listLeads() {
  return leads;
}

function createLead({ name, email, source }) {
  const newLead = { id: nextId++, name, email, source };
  leads.push(newLead);
  return newLead;
}

module.exports = { listLeads, createLead };
