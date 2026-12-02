// ===============================
// STEPSTYLE - JAVASCRIPT
// ===============================

// WhatsApp number
// 252 = Somalia country code.
// Hubi in number-ka WhatsApp-ka sax yahay.
const whatsappNumber = "2525527854";

// Products
const products = [

  {
    id: 1,
    name: "Urban Classic Sneakers",
    category: "Men",
    price: 45,
    badge: "BEST SELLER",
    sizes: [40, 41, 42, 43, 44, 45],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85"
  },

  {
    id: 2,
    name: "Elegant Women's Heels",
    category: "Women",
    price: 50,
    badge: "NEW",
    sizes: [36, 37, 38, 39, 40, 41],
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd?auto=format&fit=crop&w=700&q=85"
  },

  {
    id: 3,
    name: "Kids Sport Sneakers",
    category: "Kids",
    price: 30,
    badge: "POPULAR",
    sizes: [28, 29, 30, 31, 32, 33],
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=700&q=85"
  },

  {
    id: 4,
    name: "Premium Black Sneakers",
    category: "Men",
    price: 55,
    badge: "NEW",
    sizes: [40, 41, 42, 43, 44, 45],
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=700&q=85"
  },

  {
    id: 5,
    name: "Women's Everyday Shoes",
    category: "Women",
    price: 42,
    badge: "POPULAR",
    sizes: [36, 37, 38, 39, 40, 41],
    image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=700&q=85"
  },

  {
    id: 6,
    name: "Kids Casual Shoes",
    category: "Kids",
    price: 25,
    badge: "BEST SELLER",
    sizes: [28, 29, 30, 31, 32, 33],
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=700&q=85"
  },

  {
    id: 7,
    name: "Men's Street Sneakers",
    category: "Men",
    price: 48,
    badge: "NEW",
    sizes: [40, 41, 42, 43, 44, 45],
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=85"
  },

  {
    id: 8,
    name: "Women's Fashion Sneakers",
    category: "Women",
    price: 46,
    badge: "TRENDING",
    sizes: [36, 37, 38, 39, 40, 41],
    image: "https://images.unsplash.com/photo-1515347619252-60a4see9b9?auto=format&fit=crop&w=700&q=85"
  }

];

// Cart data
let cart = JSON.parse(localStorage.getItem("stepstyleCart")) || [];

// Favorites
let favorites = [];

// Current filter
let activeFilter = "All";

// ===============================
// SELECT ELEMENTS
// ===============================

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

const searchInput = document.getElementById("searchInput");

// ===============================
// DISPLAY PRODUCTS
// ===============================

function displayProducts() {

  const searchText = searchInput.value.toLowerCase();

  const filteredProducts = products.filter(product => {

    const matchesCategory =
      activeFilter === "All" ||
      product.category === activeFilter;

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;

  });

  productGrid.innerHTML = "";

  if (filteredProducts.length === 0) {

    productGrid.innerHTML =
      `<p class="empty-cart">No products found.</p>`;

    return;
  }

  filteredProducts.forEach(product => {

    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `

      <div class="product-image">

        <img src="${product.image}" alt="${product.name}">

        <span class="product-badge">${product.badge}</span>

        <button class="favorite-btn ${favorites.includes(product.id) ? "favorited" : ""}"
          onclick="toggleFavorite(${product.id})">
          ${favorites.includes(product.id) ? "♥" : "♡"}
        </button>

      </div>

      <div class="product-info">

        <span class="product-category">${product.category}</span>

        <h3>${product.name}</h3>

        <p class="product-price">$${product.price.toFixed(2)}</p>

        <label class="size-label">Select Shoe Size</label>

        <select class="size-select" id="size-${product.id}">

          <option value="">Choose size</option>

          ${product.sizes.map(size =>
            `<option value="${size}">${size}</option>`
          ).join("")}

        </select>

        <button class="add-cart"
          onclick="addToCart(${product.id})">
          ADD TO CART
        </button>

      </div>

    `;

    productGrid.appendChild(card);

  });

}

// ===============================
// CATEGORY FILTER
// ===============================

document.querySelectorAll(".filter-btn").forEach(button => {

  button.addEventListener("click", () => {

    activeFilter = button.dataset.filter;

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    displayProducts();

  });

});

// Category cards
document.querySelectorAll(".category-card").forEach(card => {

  card.addEventListener("click", () => {

    activeFilter = card.dataset.category;

    document.querySelectorAll(".filter-btn").forEach(btn => {

      btn.classList.toggle(
        "active",
        btn.dataset.filter === activeFilter
      );

    });

    displayProducts();

    document.getElementById("products").scrollIntoView({
      behavior: "smooth"
    });

  });

});

// Footer category links
document.querySelectorAll("[data-footer-category]").forEach(link => {

  link.addEventListener("click", () => {

    activeFilter = link.dataset.footerCategory;

    document.querySelectorAll(".filter-btn").forEach(btn => {

      btn.classList.toggle(
        "active",
        btn.dataset.filter === activeFilter
      );

    });

    displayProducts();

  });

});

// ===============================
// SEARCH
// ===============================

document.getElementById("searchToggle").addEventListener("click", () => {

  document.getElementById("searchBox").classList.toggle("show");

  searchInput.focus();

});

searchInput.addEventListener("input", displayProducts);

// ===============================
// FAVORITES
// ===============================

function toggleFavorite(productId) {

  if (favorites.includes(productId)) {

    favorites = favorites.filter(id => id !== productId);

  } else {

    favorites.push(productId);

  }

  displayProducts();

}

// ===============================
// ADD TO CART
// ===============================

function addToCart(productId) {

  const product = products.find(p => p.id === productId);

  const sizeSelect = document.getElementById(`size-${productId}`);

  const selectedSize = sizeSelect.value;

  if (selectedSize === "") {

    alert("Please select a shoe size first!");

    return;

  }

  const existingItem = cart.find(item =>
    item.id === productId &&
    item.size === selectedSize
  );

  if (existingItem) {

    existingItem.quantity++;

  } else {

    cart.push({

      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      size: selectedSize,
      quantity: 1

    });

  }

  saveCart();

  renderCart();

  openCart();

}

// ===============================
// SAVE CART
// ===============================

function saveCart() {

  localStorage.setItem(
    "stepstyleCart",
    JSON.stringify(cart)
  );

}

// ===============================
// DISPLAY CART
// ===============================

function renderCart() {

  cartItems.innerHTML = "";

  if (cart.length === 0) {

    cartItems.innerHTML =
      `<p class="empty-cart">Your cart is empty.</p>`;

  }

  cart.forEach(item => {

    const cartItem = document.createElement("div");

    cartItem.className = "cart-item";

    cartItem.innerHTML = `

      <img src="${item.image}" alt="${item.name}">

      <div class="cart-item-info">

        <h4>${item.name}</h4>

        <p>Size: ${item.size}</p>

        <p>Price: $${item.price.toFixed(2)}</p>

        <div class="quantity-controls">

          <button onclick="changeQuantity(${item.id}, '${item.size}', -1)">
            −
          </button>

          <span>${item.quantity}</span>

          <button onclick="changeQuantity(${item.id}, '${item.size}', 1)">
            +
          </button>

          <button class="remove-item"
            onclick="removeItem(${item.id}, '${item.size}')">
            Remove
          </button>

        </div>

      </div>

    `;

    cartItems.appendChild(cartItem);

  });

  // Calculate cart quantity
  const totalQuantity = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  cartCount.textContent = totalQuantity;

  // Calculate total price
  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  cartTotal.textContent = "$" + totalPrice.toFixed(2);

}

// ===============================
// CHANGE QUANTITY
// ===============================

function changeQuantity(productId, size, change) {

  const item = cart.find(item =>
    item.id === productId &&
    item.size === size
  );

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {

    cart = cart.filter(cartItem =>
      !(cartItem.id === productId && cartItem.size === size)
    );

  }

  saveCart();

  renderCart();

}

// ===============================
// REMOVE CART ITEM
// ===============================

function removeItem(productId, size) {

  cart = cart.filter(item =>
    !(item.id === productId && item.size === size)
  );

  saveCart();

  renderCart();

}

// ===============================
// OPEN & CLOSE CART
// ===============================

function openCart() {

  cartDrawer.classList.add("open");

  cartOverlay.classList.add("show");

}

function closeCart() {

  cartDrawer.classList.remove("open");

  cartOverlay.classList.remove("show");

}

document.getElementById("cartToggle").addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

// ===============================
// WHATSAPP ORDER
// ===============================

document.getElementById("whatsappOrder").addEventListener("click", () => {

  if (cart.length === 0) {

    alert("Your cart is empty!");

    return;

  }

  let message = "Hello STEPSTYLE! I would like to order:\n\n";

  cart.forEach(item => {

    message +=
      "Product: " + item.name + "\n" +
      "Category: " + item.category + "\n" +
      "Size: " + item.size + "\n" +
      "Quantity: " + item.quantity + "\n" +
      "Price: $" + (item.price * item.quantity).toFixed(2) +
      "\n\n";

  });

  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  message += "Total: $" + totalPrice.toFixed(2) + "\n\n";

  message += "Location: Bosaso, Somalia";

  const whatsappURL =
    "https://wa.me/" +
    whatsappNumber +
    "?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL, "_blank");

});

// Contact WhatsApp
document.getElementById("contactWhatsApp").href =
  "https://wa.me/" + whatsappNumber;

// Footer WhatsApp
document.getElementById("footerWhatsApp").href =
  "https://wa.me/" + whatsappNumber;

// ===============================
// MOBILE MENU
// ===============================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("show");

});

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("show");

  });

});

// ===============================
// NEWSLETTER
// ===============================

document.getElementById("newsletterForm").addEventListener("submit", function(event) {

  event.preventDefault();

  const email = document.getElementById("newsletterEmail").value;

  document.getElementById("newsletterMessage").textContent =
    "Thank you! " + email + " has been entered.";

  this.reset();

});

// ===============================
// INITIALIZE WEBSITE
// ===============================

displayProducts();

renderCart();