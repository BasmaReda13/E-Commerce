function isUserLoggedIn() {
  return localStorage.getItem('isLoggedIn') === 'true';
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItemsDiv = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");
const checkoutBtn = document.getElementById("checkoutBtn");

function displayCart() {
  console.log("displayCart() called");

  if (!isUserLoggedIn()) {
    alert('Please login to add items to cart!');
    window.location.href = 'login.html';
    return;
  }

  cartItemsDiv.innerHTML = "";

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
    totalPriceEl.textContent = "Total: $0";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");

    itemDiv.innerHTML = `
      <p><strong>${item.title}</strong></p>
      <p>Price: $${item.price}</p>
      <p>
        Quantity: 
        <button onclick="decreaseQuantity(${index})">-</button>
        <span>${item.quantity}</span>
        <button onclick="increaseQuantity(${index})">+</button>
      </p>
      <button onclick="removeItem(${index})">Remove</button>
      <hr>
    `;

    cartItemsDiv.appendChild(itemDiv);
    total += item.price * item.quantity;
  });

  totalPriceEl.textContent = `Total: $${total.toFixed(2)}`;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function increaseQuantity(index) {
  cart[index].quantity += 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function decreaseQuantity(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Purchase confirmed! Thank you for your order.");
  window.location.href = "checkout.html";
  displayCart();
});

displayCart();
