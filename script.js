// State
let isLoggedIn = false;
let cartCount = 3;

// DOM Elements
const navbarActions = document.getElementById("navbarActions");
const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const cartBadge = document.getElementById("cartBadge");
const categoryItems = document.querySelectorAll(".category-item");
const addToCartBtns = document.querySelectorAll(".add-to-cart");

// Update navbar based on login state
function updateNavbar() {
  if (isLoggedIn) {
    navbarActions.innerHTML = `
      <div class="user-info">👤 Xin chào!</div>
      <button class="btn btn-secondary" id="logoutBtn">Đăng xuất</button>
      <button class="cart-btn" id="cartBtn">
        🛒
        <span class="cart-badge" id="cartBadge">${cartCount}</span>
      </button>
    `;
    document.getElementById("logoutBtn").addEventListener("click", toggleLogin);
  } else {
    navbarActions.innerHTML = `
      <button class="btn btn-secondary" id="loginBtn">👤 Đăng nhập</button>
      <button class="btn btn-primary" id="registerBtn">Đăng ký</button>
      <button class="cart-btn" id="cartBtn">
        🛒
        <span class="cart-badge" id="cartBadge">${cartCount}</span>
      </button>
    `;
    document.getElementById("loginBtn").addEventListener("click", toggleLogin);
  }
}

// Toggle login state
function toggleLogin() {
  isLoggedIn = !isLoggedIn;
  updateNavbar();
}

// Update cart badge
function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (badge) {
    badge.textContent = cartCount;
  }
}

// Add to cart
function addToCart() {
  cartCount++;
  updateCartBadge();

  // Visual feedback
  const badge = document.getElementById("cartBadge");
  if (badge) {
    badge.style.transform = "scale(1.3)";
    setTimeout(() => {
      badge.style.transform = "scale(1)";
    }, 200);
  }
}

// Category click handler
categoryItems.forEach((item) => {
  item.addEventListener("click", function () {
    categoryItems.forEach((i) => i.classList.remove("active"));
    this.classList.add("active");
  });
});

// Add to cart buttons
addToCartBtns.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    addToCart();
  });
});

// Initial setup
loginBtn.addEventListener("click", toggleLogin);
updateCartBadge();
