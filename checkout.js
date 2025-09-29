// Display cart items
const cartContainer = document.getElementById('checkout');
if (cartContainer) {
  cartContainer.innerHTML = "<h2>Your Cart</h2>";

  const products = {
    "Coffee": 3.95,
    "Latte": 4.95,
    "Iced Coffee": 5.95,
    "Matcha Latte": 7.00
  };

  let grandTotal = 0;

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

  if (grandTotal > 0) {
    const totalElem = document.createElement('p');
    totalElem.textContent = `Grand Total: $${grandTotal.toFixed(2)}`;
    cartContainer.appendChild(totalElem);
  } else {
    cartContainer.innerHTML += "<p>Your cart is empty.</p>";
  }
}

// Checkout form
window.addEventListener("load", function () {
  const form = document.getElementById("my-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (checkForm()) {
      displayData();
      console.log('Form Submitted');
    }
  });
});

function checkForm() {
  const cardNum = document.getElementById("cardnum").value.trim();
  const cardName = document.getElementById("cardname").value.trim();
  const exp = document.getElementById("exp").value.trim();
  const cvv = document.getElementById("cvv").value.trim();

  if (!cardNum) { alert("Please enter your card number"); return false; }
  if (!cardName) { alert("Please enter your name"); return false; }
  if (!exp) { alert("Please enter your expiration date"); return false; }
  if (!cvv) { alert("Please enter your CVV"); return false; }

  localStorage.setItem("cardNum", cardNum);
  localStorage.setItem("cardName", cardName);
  localStorage.setItem("exp", exp);
  localStorage.setItem("cvv", cvv);

  return true;
}

function displayData() {
  const cardNum = localStorage.getItem("cardNum");
  const cardName = localStorage.getItem("cardName");
  const exp = localStorage.getItem("exp");
  const cvv = localStorage.getItem("cvv");

  document.getElementById("num-output").innerHTML = `Number: ${cardNum}`;
  document.getElementById("name-output").innerHTML = `Name: ${cardName}`;
  document.getElementById("exp-output").innerHTML = `Expiration: ${exp}`;
  document.getElementById("cvv-output").innerHTML = `CVV: ${cvv}`;
}
