const cart = [{ id: 1, productName: "Mouse", quantity: 1, price: 99.9 }];
let nextId = 2;

function listCartItems() {
  return cart;
}

function createCartItem({ productName, quantity, price }) {
  const newItem = { id: nextId++, productName, quantity, price };
  cart.push(newItem);
  return newItem;
}

function getCartSummary() {
  const items = listCartItems();
  const total = items.reduce((acc, item) => acc + item.quantity * item.price, 0);

  return { items, total };
}

module.exports = { getCartSummary, createCartItem };
