// =============== Global Variables ===============
let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// =============== Initialize Page ===============
document.addEventListener("DOMContentLoaded", () => {
  fetch("products.json")
    .then(res => res.json())
    .then(data => {
      products = data;
      renderProductGrid();
    });

  updateCartCount();

  // Filters
  document.getElementById("animalFilter")?.addEventListener("change", filterProducts);
  document.getElementById("categoryFilter")?.addEventListener("change", filterProducts);
});

// =============== Render Product Grid ===============

function renderProductGrid(filtered = products) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = "";

  filtered.forEach(p => {
    // get the minimum price to display on grid
    const prices = p.variants.map(v => parseFloat(v.price));
    const displayPrice = (Math.min(...prices) || 0).toFixed(2);

    const div = document.createElement("div");
    div.className = "product__card fade-in";
    div.innerHTML = `
      <img src="${p.images[0]}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="price-tag">$${displayPrice}</p>
      <button class="btn" onclick="showProduct(${p.id})">View Details</button>
    `;
    grid.appendChild(div);
  });
}


// =============== Product Detail ===============
function showProduct(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const detail = document.getElementById("productDetail");
  if (!detail) return;

  detail.style.display = "flex";
  document.getElementById("productGrid").style.display = "none";

  // create option values like "70|Medium (5kg)" so updatePrice can parse
  const variantOptions = product.variants.map((v, i) =>
    `<option value="${v.price}|${v.size}" ${i===0 ? "selected" : ""}>${v.size} - $${v.price}</option>`
  ).join("");

  const thumbnails = product.images.map((img, index) =>
    `<img src="${img}" 
          class="thumbnail ${index === 0 ? 'active' : ''}" 
          onclick="changeImage('${img}', this)">`
  ).join("");

  detail.innerHTML = `
    <div class="images slide-left">
      <img id="mainImage" src="${product.images[0]}" alt="${product.name}">
      <div class="thumbnails">${thumbnails}</div>
    </div>
    <div class="info slide-right">
      <h2>${product.name}</h2>
      <div class="rating">${generateStars(product.rating)} <span>(${product.rating.toFixed(1)})</span></div>
      <p>${product.description}</p>

      <label for="variantSelect">Choose size:</label>
      <select id="variantSelect" onchange="updatePrice(this.value)">
        ${variantOptions}
      </select>

      <p class="price">Price: $<span id="productPrice">${product.variants[0].price}</span></p>

      <label for="quantity">Quantity:</label>
      <input type="number" id="quantity" value="1" min="1">

      <button class="btn primary" onclick="addToCart(${product.id})">Add to Cart</button>
      <button class="btn" onclick="closeProduct()">Back</button>


      <h3>Reviews</h3>
      <div id="reviews">${renderReviews(product.id)}</div>

      <div class="review-form">
        <h4>Leave a Review</h4>
        <input type="text" id="reviewName" placeholder="Your name">
        <select id="reviewStars">
          <option value="5">⭐⭐⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐</option>
          <option value="3">⭐⭐⭐</option>
          <option value="2">⭐⭐</option>
          <option value="1">⭐</option>
        </select>
        <textarea id="reviewText" placeholder="Write your review..."></textarea>
        <button onclick="submitReview(${product.id})">Submit Review</button>
      </div>

      <h3>Suggested Products</h3>
      <div id="relatedProducts"></div>
    </div>
  `;

  // ensure the productPrice reflects selected variant (in case variants[0] not selected by default)
  const sel = document.getElementById('variantSelect');
  if (sel) updatePrice(sel.value);

  renderRelatedProducts(product);
}

function closeProduct() {
  document.getElementById("productDetail").style.display = "none";
  document.getElementById("productGrid").style.display = "grid";
}

// =============== Image Thumbnails ===============
function changeImage(src, thumbEl) {
  const mainImage = document.getElementById("mainImage");
  mainImage.src = src;
  document.querySelectorAll(".thumbnail").forEach(t => t.classList.remove("active"));
  thumbEl.classList.add("active");
}

// =============== Cart System ===============
function addToCart(id) {
  console.log("✅ addToCart fired with ID:", id);

  const product = products.find(p => p.id === id);
  if (!product) return;

  const qty = Math.max(1, parseInt(document.getElementById("quantity")?.value || 1));

  // Parse selected variant value ("price|size")
  const variantVal = document.getElementById("variantSelect")?.value || "";
  const [priceStr, size] = variantVal.split("|");
  const price = parseFloat(priceStr) || 0;

  const existingIndex = cart.findIndex(i => i.id === id && i.size === size);

  if (existingIndex > -1) {
    cart[existingIndex].quantity += qty;
    cart[existingIndex].price = price;
  } else {
    cart.push({
      id,
      name: product.name,
      size,
      price,
      quantity: qty,
      images: product.images
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  // Show popup with correct subtotal
  showCartPopup(product, size, qty, price);
}


// =============== Reviews ===============
function getReviews(productId) {
  const reviews = JSON.parse(localStorage.getItem("reviews")) || {};
  return reviews[productId] || [];
}

function saveReview(productId, review) {
  const reviews = JSON.parse(localStorage.getItem("reviews")) || {};
  if (!reviews[productId]) reviews[productId] = [];
  reviews[productId].push(review);
  localStorage.setItem("reviews", JSON.stringify(reviews));
}

function renderReviews(productId) {
  const reviews = getReviews(productId);
  if (!reviews.length) return "<p>No reviews yet. Be the first!</p>";
  return reviews.map(r =>
    `<div class="review fade-in">
       <strong>${r.name}</strong> - ${"⭐".repeat(r.stars)}
       <p>${r.comment}</p>
     </div>`
  ).join("");
}

function submitReview(productId) {
  const name = document.getElementById("reviewName").value.trim();
  const stars = parseInt(document.getElementById("reviewStars").value);
  const comment = document.getElementById("reviewText").value.trim();

  if (!name || !comment) {
    alert("⚠️ Please enter your name and comment.");
    return;
  }

  const review = { name, stars, comment };
  saveReview(productId, review);

  document.getElementById("reviews").innerHTML = renderReviews(productId);
  document.getElementById("reviewName").value = "";
  document.getElementById("reviewText").value = "";
}

// =============== Suggested Products ===============
function renderRelatedProducts(product) {
  const relatedDiv = document.getElementById("relatedProducts");
  relatedDiv.innerHTML = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3)
    .map(p =>
      `<div class="related-product fade-in" onclick="showProduct(${p.id})">
        <img src="${p.images[0]}" alt="${p.name}">
        <p>${p.name}</p>
      </div>`
    ).join("");
}

// =============== Helpers ===============
function generateStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += i <= Math.floor(rating) ? "⭐" : "☆";
  }
  return stars;
}

function updatePrice(value) {
  // value format: "price|size"
  if (!value) return;
  const [price, size] = String(value).split('|');
  const priceEl = document.getElementById('productPrice');
  const select = document.getElementById('variantSelect');
  if (priceEl) priceEl.textContent = parseFloat(price).toFixed(2);
  if (select) select.dataset.size = size || '';
}


// =============== popup ===============
function showCartPopup(product, size, qty, price) {
  const popup = document.getElementById("cartPopup");
  if (!popup) {
    console.warn("⚠️ Popup HTML missing in shop.html");
    return;
  }

  console.log("✅ showCartPopup fired with:", product.name, size, qty, price);

  const productDiv = document.getElementById("popupProduct");
  const suggestionsDiv = document.getElementById("popupSuggestions");

  productDiv.innerHTML = `
    <img src="${product.images[0]}" alt="${product.name}">
    <div>
      <p><strong>${product.name}</strong></p>
      <p>Size: ${size || "-"}</p>
      <p>Qty: ${qty}</p>
      <p>Subtotal: $${(price * qty).toFixed(2)}</p>
    </div>
  `;

  const suggestions = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3)
    .map(p => `
      <div class="suggestion" onclick="showProduct(${p.id})">
        <img src="${p.images[0]}" alt="${p.name}">
        <p>${p.name}</p>
      </div>
    `)
    .join("");

  suggestionsDiv.innerHTML = suggestions || "<p>No suggestions available</p>";

  // Show popup only once
  popup.style.display = "flex";

  // Close handlers
  document.getElementById("closePopup").onclick = () => {
    popup.style.display = "none";
  };
  popup.onclick = (e) => {
    if (e.target === popup) popup.style.display = "none";
  };
}

function updateCartCount() {
  const countEl = document.getElementById("cartCount");
  if (countEl) {
    const count = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
    countEl.textContent = count;
  }
}

// =============== Filters ===============
function filterProducts() {
  const animal = document.getElementById("animalFilter")?.value || "all";
  const category = document.getElementById("categoryFilter")?.value || "all";

  let filtered = products.slice();

  if (animal !== "all") {
    filtered = filtered.filter(p => (p.animal || "").toLowerCase() === animal.toLowerCase());
  }

  if (category !== "all") {
    filtered = filtered.filter(p => (p.category || "").toLowerCase() === category.toLowerCase());
  }

  renderProductGrid(filtered);
}
