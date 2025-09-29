const cartContainer = document.getElementById('cart');
cartContainer.innerHTML = "<h2>Your Cart</h2>";

// Define your product info
const products = {
  "Coffee": 3.95,
  "Latte": 4.95,
  "Iced Coffee": 5.95,
  "Matcha Latte": 7.00
};

let grandTotal = 0;

// Loop through products
for (const name in products) {
  const quantity = parseInt(localStorage.getItem(name)) || 0;

  if (quantity > 0) {
    const price = products[name];
    const total = (price * quantity).toFixed(2);
    grandTotal += price * quantity;

    const item = document.createElement('p');
    item.textContent = `${name}: Quantity: ${quantity}, Total: $${total}`;
    cartContainer.appendChild(item);
  }
}

// Show grand total
if (grandTotal > 0) {
  const totalElem = document.createElement('p');
  totalElem.textContent = `Grand Total: $${grandTotal.toFixed(2)}`;
  cartContainer.appendChild(totalElem);
} else {
  cartContainer.innerHTML += "<p>Your cart is empty.</p>";
}
