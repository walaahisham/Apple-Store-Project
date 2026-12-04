
// ================= CART MANAGER =================

window.CartManager = {
  KEY: "appleStoreCart",

  // Get cart items from localStorage.
  getCart() {
    try {
      const cart = JSON.parse(localStorage.getItem(this.KEY));
      return Array.isArray(cart) ? cart : [];
    } catch {
      return [];
    }
  },

  // Save cart items and update the cart badge.
  saveCart(cart) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(cart));
      this.updateBadge();
    } catch (error) {
      console.error("Unable to save cart:", error);
      window.showToast?.("Unable to save your cart.");
    }
  },

  // Update the cart counter.
  updateBadge() {
    const badge = document.getElementById("cartCountBadge");

    if (!badge) return;

    const totalQty = this.getCart().reduce(
      (sum, item) => sum + Math.max(0, Number(item.qty) || 0),
      0
    );

    const changed = badge.textContent !== String(totalQty);

    badge.textContent = totalQty;
    badge.hidden = totalQty === 0;

    // Play the badge animation when the quantity changes.
    if (changed && totalQty > 0) {
      badge.classList.remove("bump");
      void badge.offsetWidth;
      badge.classList.add("bump");
    }
  },

  // Add a product to the cart.
  addItem(productId, colorIndex = 0, storage = null) {
    const product = window.PRODUCTS?.find(
      (item) => String(item.id) === String(productId)
    );

    if (!product) return;

    const colors = Array.isArray(product.colors) ? product.colors : [];
    const selectedIndex = Number(colorIndex);
    const chosenColor = colors[selectedIndex] || colors[0];

    // Check product and color availability.
    if (!product.inStock || !chosenColor?.available) {
      window.showToast?.(window.StoreState.t("toastOutOfStock"));
      return;
    }

    const storageOptions = Array.isArray(product.storageOptions)
      ? product.storageOptions
      : [];

    const chosenStorage = storage || storageOptions[0];

    if (!chosenStorage || !storageOptions.includes(chosenStorage)) {
      return;
    }

    const cart = this.getCart();

    const itemKey = `${product.id}_${selectedIndex}_${chosenStorage}`;

    const existing = cart.find((item) => item.key === itemKey);

    if (existing) {
      existing.qty = (Number(existing.qty) || 0) + 1;
    } else {
      cart.push({
        key: itemKey,
        productId: product.id,
        colorIndex: selectedIndex,
        storage: chosenStorage,
        qty: 1
      });
    }

    this.saveCart(cart);

    window.showToast?.(window.StoreState.t("toastAddedCart"));
  },

  // Change the quantity of a cart item.
  changeQty(key, delta) {
    let cart = this.getCart();

    const item = cart.find((item) => item.key === key);

    if (!item) return;

    item.qty = (Number(item.qty) || 0) + Number(delta);

    // Remove the item when its quantity reaches zero.
    if (item.qty <= 0) {
      cart = cart.filter((item) => item.key !== key);
    }

    this.saveCart(cart);
    this.renderCartPage();
  },

  // Remove an item from the cart.
  removeItem(key) {
    const cart = this.getCart().filter(
      (item) => item.key !== key
    );

    this.saveCart(cart);
    this.renderCartPage();
  },

  // Clear all cart items.
  clearCart() {
    this.saveCart([]);
  },

  // Render the shopping cart page.
  renderCartPage() {
    const container = document.getElementById("cartItemsContainer");
    const summaryRows = document.getElementById("summaryRows");
    const checkoutPanel = document.getElementById("checkoutPanel");

    if (!container || !summaryRows) return;

    const lang = window.StoreState.getLang();
    const cart = this.getCart();

    // Remove invalid products from the displayed cart.
    const validCart = cart.filter((item) =>
      window.PRODUCTS?.some(
        (product) => String(product.id) === String(item.productId)
      )
    );

    if (validCart.length !== cart.length) {
      this.saveCart(validCart);
    }

    if (validCart.length === 0) {
      if (checkoutPanel) {
        checkoutPanel.style.display = "none";
      }

      container.style.gridColumn = "1 / -1";

      container.innerHTML = `
        <div class="empty-state">

          <div class="empty-icon">🛒</div>

          <h3>${window.StoreState.t("emptyCartTitle")}</h3>

          <p>${window.StoreState.t("emptyCartDesc")}</p>

          <br>

          <a href="index.html" class="btn-primary">
            ${window.StoreState.t("heroExploreBtn")}
          </a>

        </div>
      `;

      summaryRows.innerHTML = "";

      return;
    }

    if (checkoutPanel) {
      checkoutPanel.style.display = "block";
    }

    container.style.gridColumn = "auto";

    let totalEGP = 0;
    let totalUSD = 0;

    // Generate cart product cards.
    container.innerHTML = validCart.map((item) => {
      const product = window.PRODUCTS.find(
        (p) => String(p.id) === String(item.productId)
      );

      if (!product) return "";

      const colors = product.colors || [];
      const colorObj = colors[item.colorIndex] || colors[0];

      if (!colorObj) return "";

      const qty = Math.max(1, Number(item.qty) || 1);

      totalEGP += Number(product.priceEGP || 0) * qty;
      totalUSD += Number(product.priceUSD || 0) * qty;

      return `
        <div class="cart-item-row">

          <img
            src="${escapeReceiptText(colorObj.image)}"
            alt="${escapeReceiptText(product.name?.[lang] || "")}"
            loading="lazy"
            decoding="async"
          >

          <div>

            <h3>
              ${escapeReceiptText(product.name?.[lang] || "")}
            </h3>

            <p style="color: var(--text-secondary); font-size: 0.88rem;">
              ${escapeReceiptText(colorObj.name?.[lang] || "")}
              •
              ${escapeReceiptText(item.storage)}
            </p>

            <strong style="color: var(--accent-blue);">
              ${window.StoreState.formatPrice(product)}
            </strong>

            <div class="qty-controls">

              <button
                type="button"
                class="qty-btn"
                onclick="CartManager.changeQty('${escapeReceiptText(item.key)}', -1)"
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>${qty}</span>

              <button
                type="button"
                class="qty-btn"
                onclick="CartManager.changeQty('${escapeReceiptText(item.key)}', 1)"
                aria-label="Increase quantity"
              >
                +
              </button>

            </div>

          </div>

          <button
            type="button"
            class="btn-outline"
            onclick="CartManager.removeItem('${escapeReceiptText(item.key)}')"
          >
            ${window.StoreState.t("removeLabel")}
          </button>

        </div>
      `;
    }).join("");

    // Calculate and display cart totals.
    const formattedTotal = window.StoreState.formatRawAmount(
      totalEGP,
      totalUSD
    );

    summaryRows.innerHTML = `
      <div class="summary-row">

        <span>
          ${window.StoreState.t("subtotalLabel")}
        </span>

        <strong>${formattedTotal}</strong>

      </div>

      <div class="summary-row">

        <span>
          ${window.StoreState.t("shippingLabel")}
        </span>

        <strong style="color: var(--success-text);">
          ${window.StoreState.t("freeShipping")}
        </strong>

      </div>

      <div class="summary-row total">

        <span>
          ${window.StoreState.t("totalLabel")}
        </span>

        <span>${formattedTotal}</span>

      </div>
    `;
  },

  // Initialize the checkout form.
  initCheckoutForm() {
    const form = document.getElementById("checkoutForm");
    const receipt = document.getElementById("orderReceipt");
    const cartLayout = document.getElementById("cartLayout");

    if (!form || form.dataset.ready) return;

    form.dataset.ready = "1";

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      // Read customer information.
      const name = document.getElementById("customerName")?.value.trim();
      const phone = document.getElementById("customerPhone")?.value.trim();

      const citySelect = document.getElementById("customerCity");

      const city = citySelect?.options[
        citySelect.selectedIndex
      ]?.textContent.trim() || "";

      const address = document.getElementById("customerAddress")?.value.trim();
      const payment = document.getElementById("paymentMethod")?.value;

      const cartSnapshot = this.getCart();

      // Validate checkout information.
      if (!name || !phone || !city || !address || !payment) {
        return;
      }

      if (!cartSnapshot.length) return;

      // Prepare order items.
      const orderItems = cartSnapshot.map((item) => {
        const product = window.PRODUCTS?.find(
          (p) => String(p.id) === String(item.productId)
        );

        if (!product) return null;

        const color = product.colors?.[item.colorIndex] || product.colors?.[0];

        if (!color) return null;

        return {
          productId: product.id,
          name: product.name,
          image: color.image,
          color: color.name,
          storage: item.storage,
          qty: Math.max(1, Number(item.qty) || 1),
          priceEGP: Number(product.priceEGP) || 0,
          priceUSD: Number(product.priceUSD) || 0
        };
      }).filter(Boolean);

      if (!orderItems.length) return;

      // Calculate order totals.
      const totals = orderItems.reduce(
        (sum, item) => ({
          egp: sum.egp + item.priceEGP * item.qty,
          usd: sum.usd + item.priceUSD * item.qty
        }),
        { egp: 0, usd: 0 }
      );

      // Generate a unique order number.
      const orderNum = "APL-" + Date.now().toString().slice(-8);

      // Create the order object.
      const order = {
        id: orderNum,
        createdAt: new Date().toISOString(),

        customer: {
          name,
          phone,
          city,
          address
        },

        payment,
        items: orderItems,
        totals,
        currency: window.StoreState.getCurrency(),
        status: "received"
      };

      // Save the order.
      let orders = [];

      try {
        const savedOrders = JSON.parse(
          localStorage.getItem("appleStoreOrders") || "[]"
        );

        orders = Array.isArray(savedOrders) ? savedOrders : [];
      } catch {
        orders = [];
      }

      orders.unshift(order);

      try {
        localStorage.setItem(
          "appleStoreOrders",
          JSON.stringify(orders)
        );
      } catch (error) {
        console.error("Unable to save order:", error);
        window.showToast?.("Unable to save your order.");
        return;
      }

      // Clear the cart after successful order saving.
      this.clearCart();

      // Hide the cart and display the order receipt.
      if (cartLayout) {
        cartLayout.hidden = true;
      }

      if (receipt) {
        receipt.hidden = false;

        receipt.innerHTML = `
          <div style="font-size: 3.5rem; margin-bottom: 12px;">
            ✅
          </div>

          <h2>
            ${window.StoreState.t("orderSuccessTitle")}
          </h2>

          <p style="margin-block: 10px; font-size: 1.1rem;">
            ${window.StoreState.t("orderNumberLabel")}
            <strong>${escapeReceiptText(orderNum)}</strong>
          </p>

          <p style="color: var(--text-secondary); margin-bottom: 20px;">

            <span>
              ${escapeReceiptText(name)}
              (${escapeReceiptText(phone)})
              — ${escapeReceiptText(city)}
            </span>

            <br>

            ${window.StoreState.t("orderThanksMsg")}

          </p>

          <a href="index.html" class="btn-primary">
            ${window.StoreState.t("continueShoppingBtn")}
          </a>
        `;
      }

      // Refresh the orders page if its list exists.
      window.OrdersManager?.render();
    });
  }
};


// ================= HTML ESCAPE HELPER =================

// Escape dynamic text before inserting it into HTML.
function escapeReceiptText(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}
