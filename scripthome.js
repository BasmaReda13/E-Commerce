// ========== Check if user is logged in ==========
function isUserLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

// ========== Global Variables ==========
var productList = document.getElementById("productList");
var searchInput = document.getElementById("searchInput");
var searchBtn = document.getElementById("searchBtn");

var allProducts = [];
var cart = JSON.parse(localStorage.getItem("cart")) || [];

// ========== Fetch and Display Products ==========
fetch("https://fakestoreapi.com/products")
  .then(function (res) {
    return res.json();
  })
  .then(function (data) {
    allProducts = data;
    displayProducts(allProducts);
  })
  .catch(function (err) {
    console.error("Error fetching products:", err);
  });

// ========== Display Products ==========
function displayProducts(products) {
  productList.innerHTML = "";
  products.forEach(function (product) {
    var card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML =
      '<img src="' +
      product.image +
      '" alt="' +
      product.title +
      '">' +
      "<h3>" +
      product.title +
      "</h3>" +
      "<p>$" +
      product.price +
      "</p>" +
      '<button onclick="addToCart(' +
      product.id +
      ')">Add to Cart</button>';
    productList.appendChild(card);
  });
}

// ========== Add to Cart ==========
function addToCart(id) {
  if (!isUserLoggedIn()) {
    alert("Please login to add items to cart!");
    window.location.href = "login.html";
    return;
  }

  var product = allProducts.find(function (p) {
    return p.id === id;
  });

  var existingProduct = cart.find(function (item) {
    return item.id === id;
  });

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    var newProduct = Object.assign({}, product, { quantity: 1 });
    cart.push(newProduct);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(product.title + " added to cart!");
}

// ========== Filter Products ==========
function filterProducts() {
  var searchValue = searchInput.value.trim();
  var regex = new RegExp(searchValue, "i");
  var filteredProducts = allProducts.filter(function (p) {
    return regex.test(p.title);
  });
  displayProducts(filteredProducts);
}
searchBtn.addEventListener("click", filterProducts);

// ========== Profile & Navbar Logic ==========
document.addEventListener("DOMContentLoaded", function () {
  // إخفاء الـ dropdown في البداية
  var profileDropdown = document.getElementById("profileDropdown");
  if (profileDropdown) {
    profileDropdown.classList.add("hidden");
  }

  var loginLink = document.getElementById("loginLink");
  var registerLink = document.getElementById("registerLink");
  var userProfile = document.getElementById("userProfile");
  var userName = document.getElementById("userName");
  var userIcon = document.getElementById("userIcon");
  var profileDropdown = document.getElementById("profileDropdown");
  var dropdownName = document.getElementById("dropdownName");
  var dropdownEmail = document.getElementById("dropdownEmail");
  var logoutBtn = document.getElementById("logoutBtn");

  var loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

  if (loggedUser && loggedUser.username) {
    localStorage.setItem("isLoggedIn", "true");
    loginLink.style.display = "none";
    registerLink.style.display = "none";
    userProfile.classList.remove("hidden");

    userName.textContent = loggedUser.username;
    dropdownName.textContent = loggedUser.username;
    dropdownEmail.textContent = loggedUser.email || "";
  } else {
    localStorage.setItem("isLoggedIn", "false");
    userProfile.classList.add("hidden");
    loginLink.style.display = "flex";
    registerLink.style.display = "flex";
  }

  // === Toggle Profile Menu ===
  userIcon.addEventListener("click", function (event) {
    event.stopPropagation();
    profileDropdown.classList.toggle("hidden");
  });

  userName.addEventListener("click", function (event) {
    event.stopPropagation();
    profileDropdown.classList.toggle("hidden");
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", function (event) {
    if (!userProfile.contains(event.target)) {
      profileDropdown.classList.add("hidden");
    }
  });

  // === Logout ===
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("loggedUser");
    localStorage.setItem("isLoggedIn", "false");
    window.location.reload();
  });
});
