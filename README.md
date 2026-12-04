
shutil.copy2("/mnt/data/image(20261204-201407).png", shots / "home-light.png")

readme = """<div align="center">

# 🍎 Apple Store

### A Modern Apple-Inspired E-Commerce Website

A responsive front-end shopping experience built with **HTML, CSS, and Vanilla JavaScript**.

[Features](#-features) • [Screenshots](#-screenshots) • [Technologies](#-technologies) • [Getting Started](#-getting-started)

</div>

---

## 📸 Screenshots

### Dark Mode
![Apple Store homepage in dark mode](screenshots/home-dark.png)

### Light Mode
![Apple Store homepage in light mode](screenshots/home-light.png)

---

## ✨ Features

- **Responsive layout** for desktop, tablet, and mobile screens.
- **Product catalog** with Apple-inspired product cards.
- **Product details** with product options such as color and storage.
- **Shopping cart** to add items, update quantities, and remove products.
- **Wishlist** to save favorite products.
- **Orders page** to view locally saved orders.
- **Search and filters** to help find products.
- **Arabic and English** language support.
- **EGP and USD** currency selection.
- **Dark and light themes**.
- **Product reviews**.
- **Contact and FAQ pages**.
- **Local Storage** to keep selected data and preferences in the browser.
- **Animations and interactive effects**.

## 🛠️ Technologies

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Browser Local Storage
- Google Fonts

## 📁 Project Structure

```text
apple-store-main/
├── index.html
├── product.html
├── cart.html
├── about.html
├── wishlist.html
├── orders.html
├── contact.html
├── faq.html
├── css/
│   ├── variables.css
│   ├── main.css
│   ├── responsive.css
│   ├── animations.css
│   ├── tech-futuristic.css
│   └── features.css
├── js/
│   ├── i18n.js
│   ├── products.js
│   ├── cart.js
│   ├── main.js
│   ├── features.js
│   ├── loader.js
│   └── lang/
│       ├── en.js
│       └── ar.js
└── images/
```

> Adjust the structure above if your actual folder or file names differ.

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd apple-store-main
```

### 3. Run the website

Open `index.html` in your browser, or use the **Live Server** extension in Visual Studio Code.

## 💾 Data Storage

The project uses the browser's Local Storage for data such as:

- Cart items
- Wishlist products
- Order history
- Product reviews
- Contact messages and newsletter subscriptions
- Theme, language, and currency preferences

This data is stored in the current browser and is not synchronized with a remote database.

## ⚠️ Notes

- This is a front-end educational project.
- No backend or remote database is connected.
- Checkout is a demonstration and does not process real payments.
- Contact messages and newsletter subscriptions are stored locally.
- This is an independent, Apple-inspired project and is not an official Apple website.

## 👩‍💻 Author

**Walaa Hisham Fathy Mahmoud**

---

<div align="center">

Made with ❤️ as a front-end graduation/course project.

</div>
