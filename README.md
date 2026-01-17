---

# 🐾 Dynapet – Responsive Pet Shop Website

Dynapet is a **responsive pet shop web application** built using **HTML, CSS, and Vanilla JavaScript**.
The project allows users to browse pet-related products, view product details, select variants (size/weight), add items to a cart, and complete a checkout flow — all with persistent storage using `localStorage`.

This project is designed to work smoothly on **desktop and mobile devices** and demonstrates real-world frontend development concepts.

---

## 📌 Project Features

### 🧭 Navigation Bar

* Logo aligned to the **left**
* Navigation buttons (**Home, Shop, Blog, Cart**) aligned to the **right**
* Broader navigation bar for better visibility
* Responsive layout for mobile and desktop
* Cart item count indicator

---

### 🛍 Product Listing (Shop Page)

* Products dynamically loaded from `products.json`
* Responsive product grid
* Smaller product cards for better layout
* Displays **minimum price** based on available variants
* Smooth hover and fade-in effects

---

### 🔍 Product Detail View

* Opens when clicking **View Details**
* Image gallery with clickable thumbnails
* Variant selection (size / weight)
* **Price updates dynamically** based on selected variant
* Quantity selector
* Product reviews system
* Suggested products from the same category

---

### 🛒 Cart System

* Add products to cart with selected variant and quantity
* Cart stored in `localStorage`
* Same product + same size merges quantities
* Cart count updates instantly
* Cart page allows:

  * View items
  * Edit quantity
  * Remove items

---

### 🪟 Add-to-Cart Popup

* Appears when an item is added to cart
* Displays:

  * Product image
  * Selected size/weight
  * Quantity
  * Price
* Shows **suggested products** from the same category
* Buttons for:

  * View Cart
  * Checkout
* Click outside or close icon to dismiss

---

### 💳 Checkout Flow

* Checkout page collects order confirmation
* Order saved as `lastOrder` in `localStorage`
* Thank You page displays order confirmation
* No backend required

---

### 🎨 Styling & UI

* Clean, professional shop appearance
* Custom background images for dashboard/shop section
* Easily changeable background images
* Bold buttons and consistent spacing
* Fully responsive design

---

## 🗂 Project Structure

```
dynapet/
│
├── assets/                # All static assets
│   ├── images
│   ├── logo.png
│   ├── products
│   ├── backgrounds
│   └── icons
│
├── auth/                  # Authentication module
│   ├── auth.html          # Login / Register page
│   ├── auth.css           # Auth-specific styles
│   └── auth.js            # Auth logic (validation, storage)
│
├── blog/                  # Blog module
│   ├── blog.html          # Blog listing page
│   ├── blog.css           # Blog styles
│   ├── blog.js            # Blog rendering logic
│   └── blog.json          # Blog data
│
├── shop/                  # Shop / E-commerce module
│   ├── shop.html          # Main shop page
│   ├── cart.html          # Cart page
│   ├── checkout.html      # Checkout page
│   ├── thankyou.html      # Order confirmation page
│   ├── products.json      # Product data
│   ├── shop.css           # Shop-specific styles
│   └── shop.js            # Shop logic (cart, popup, pricing)
│
├── terms/                 # Legal pages
│   └── tac.html           # Legal pages
│
├── index.html             # Landing / Home page
├── main.js                # Global styles
├── styles.css             # Global JS (navbar, shared logic)
├── .gitignore
└── README.md              # Project documentation
```

---

## ⚙️ Technologies Used

* **HTML5** – Page structure
* **CSS3** – Styling and responsive layout
* **JavaScript (Vanilla)** – Functionality and interactivity
* **LocalStorage API** – Cart, reviews, and order persistence
* **JSON** – Product data storage

No frameworks or external libraries are used.

---

## ▶️ How to Run the Project

### Method 1: Direct (Simple)

1. Extract the `dynapet.rar` file
2. Open `shop.html` in any modern browser
3. Start browsing products

### Method 2: Local Server (Recommended)

Some browsers block `fetch()` from local files.

```bash
# Using VS Code Live Server
Right-click shop.html → Open with Live Server
```

OR

```bash
python -m http.server
```

Then open:

```
http://localhost:8000/shop.html
```

---

## 🛠 Customization Guide

### Change Products

Edit `products.json`:

```json
{
  "id": 1,
  "name": "Dog Food",
  "category": "food",
  "variants": [
    { "size": "1kg", "price": 10 },
    { "size": "5kg", "price": 45 }
  ]
}
```

### Change Background Image

In `shop.css`:

```css
.site-dashboard {
  background-image: url("../assets/your-background.jpg");
}
```

### Change Logo

Replace:

```
assets/logo.png
```

---

## 🧠 What This Project Demonstrates

* DOM manipulation
* Event-driven JavaScript
* Cart logic and state management
* Dynamic pricing logic
* Responsive UI design
* Real-world e-commerce frontend flow
* Clean code organization

---

## 🚀 Future Enhancements

* Backend integration
* User login & authentication
* Payment gateway
* Admin panel
* Product search & filtering
* Wishlist feature

---

## 👨‍💻 Author

**Abdul**
Frontend / Data / AI Enthusiast

Built as a **portfolio + learning project**.

---

## 📄 License

This project is open-source and intended for **educational and personal use**.

---