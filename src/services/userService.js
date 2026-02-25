const users = [{ id: 1, name: "Ana", email: "ana@example.com" }];
let nextId = 2;

function listUsers() {
  return users;
}

function createUser({ name, email }) {
  const newUser = { id: nextId++, name, email };
  users.push(newUser);
  return newUser;
}

module.exports = { listUsers, createUser };
