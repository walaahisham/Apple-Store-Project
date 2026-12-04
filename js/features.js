
/* Apple Store extra storefront features:
   Wishlist, reviews, orders, contact and newsletter.
*/

(() => {
  "use strict";

  // ================= STORAGE HELPERS =================

  // Read an array from localStorage safely.
  const read = (key, fallback = []) => {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return Array.isArray(value) ? value : fallback;
    } catch {
      return fallback;
    }
  };

  // Save data in localStorage.
  const write = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Unable to save data:", error);
    }
  };

  // Escape HTML to prevent unsafe user input.
  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));

  // Get the current language.
  const lang = () => window.StoreState?.getLang?.() || "ar";

  // Get translated text.
  const tr = (key) => window.StoreState?.t?.(key) || key;

  // Find a product by its ID.
  const product = (id) =>
    window.PRODUCTS?.find((item) => String(item.id) === String(id));

  // Format product prices.
  const money = (item) => {
    if (!item) return "";

    return window.StoreState?.formatPrice?.({
      priceEGP: item.priceEGP,
      priceUSD: item.priceUSD
    }) || `${item.priceEGP} EGP`;
  };


  // ================= WISHLIST MANAGER =================

  window.WishlistManager = {
    key: "appleStoreWishlist",

    // Get saved wishlist products.
    get() {
      return this.normalize(this.key);
    },

    // Return a valid list of product IDs.
    normalize(key) {
      return read(key).filter((id) => product(id));
    },

    // Check whether a product is in the wishlist.
    has(id) {
      return this.get().some((item) => String(item) === String(id));
    },

    // Add or remove a product from the wishlist.
    toggle(id) {
      const list = this.get();
      const exists = list.some((item) => String(item) === String(id));

      const next = exists
        ? list.filter((item) => String(item) !== String(id))
        : [...list, id];

      write(this.key, next);

      this.updateBadge();
      this.render();

      const message = exists
        ? tr("removeWishlist")
        : tr("addWishlist");

      if (typeof window.showToast === "function") {
        window.showToast(message);
      }

      return !exists;
    },

    // Update the wishlist counter.
    updateBadge() {
      const badge = document.getElementById("wishlistCountBadge");

      if (!badge) return;

      const count = this.get().length;

      badge.textContent = count;
      badge.hidden = count === 0;
    },

    // Render saved wishlist products.
    render() {
      const host = document.getElementById("wishlistGrid");

      if (!host) return;

      const items = this.get()
        .map(product)
        .filter(Boolean);

      if (!items.length) {
        host.innerHTML = `
          <div class="empty-state">
            <div class="empty-icon">♡</div>
            <h3>${tr("wishlistEmpty")}</h3>
            <a class="btn-primary" href="index.html#catalogSection">
              ${tr("heroExploreBtn")}
            </a>
          </div>
        `;

        return;
      }

      host.innerHTML = items.map((p) => `
        <article class="product-card">

          <a
            class="img-wrapper"
            href="product.html?id=${encodeURIComponent(p.id)}"
          >
            <img
              src="${esc(p.defaultImage)}"
              alt="${esc(p.name?.[lang()] || "")}"
              loading="lazy"
              decoding="async"
            >
          </a>

          <h3 class="card-title">
            ${esc(p.name?.[lang()] || "")}
          </h3>

          <p class="card-tagline">
            ${esc(p.tagline?.[lang()] || "")}
          </p>

          <strong class="card-price">
            ${money(p)}
          </strong>

          <div class="card-actions">

            <a
              class="btn-outline"
              href="product.html?id=${encodeURIComponent(p.id)}"
            >
              ${tr("viewDetails")}
            </a>

            <button
              class="btn-primary"
              type="button"
              data-remove-wishlist="${esc(p.id)}"
            >
              ${tr("removeLabel")}
            </button>

          </div>
        </article>
      `).join("");
    }
  };


  // ================= REVIEWS MANAGER =================

  window.ReviewsManager = {
    key: "appleStoreReviews",

    // Get all saved reviews.
    all() {
      try {
        const data = JSON.parse(localStorage.getItem(this.key));
        return data && typeof data === "object" && !Array.isArray(data)
          ? data
          : {};
      } catch {
        return {};
      }
    },

    // Get reviews for a specific product.
    get(id) {
      const reviews = this.all()[id];
      return Array.isArray(reviews) ? reviews : [];
    },

    // Render product reviews and average rating.
    render(id) {
      const list = document.getElementById("reviewsList");
      const summary = document.getElementById("reviewsSummary");

      if (!list || !id) return;

      const reviews = this.get(id);

      const average = reviews.length
        ? (
            reviews.reduce(
              (sum, item) => sum + Number(item.rating || 0),
              0
            ) / reviews.length
          ).toFixed(1)
        : "—";

      // Update the reviews summary.
      if (summary) {
        summary.textContent = reviews.length
          ? `★ ${average} / 5 · ${reviews.length}`
          : (
              lang() === "ar"
                ? "لا توجد تقييمات بعد"
                : "No reviews yet"
            );
      }

      // Display reviews.
      list.innerHTML = reviews.length
        ? reviews.slice().reverse().map((item) => {
            const rating = Math.min(
              5,
              Math.max(0, Number(item.rating) || 0)
            );

            const date = new Date(item.createdAt);

            const dateText = Number.isNaN(date.getTime())
              ? ""
              : date.toLocaleDateString(
                  lang() === "ar" ? "ar-EG" : "en-US"
                );

            return `
              <article class="review-card">

                <div class="review-card-head">
                  <strong>${esc(item.name)}</strong>

                  <span>
                    ${"★".repeat(rating)}${"☆".repeat(5 - rating)}
                  </span>
                </div>

                <p>${esc(item.text)}</p>

                <small>${esc(dateText)}</small>

              </article>
            `;
          }).join("")
        : `
          <p class="muted-copy">
            ${
              lang() === "ar"
                ? "كوني أول من يضيف تقييماً لهذا المنتج."
                : "Be the first to review this product."
            }
          </p>
        `;
    },

    // Initialize the review form.
    init() {
      const form = document.getElementById("reviewForm");

      if (!form || form.dataset.ready) return;

      form.dataset.ready = "1";

      const id = document.getElementById("reviewProductId")?.value;

      if (!id) return;

      this.render(id);

      form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("reviewName")?.value.trim();
        const rating = Number(
          document.getElementById("reviewRating")?.value
        );
        const text = document.getElementById("reviewText")?.value.trim();

        // Validate the submitted review.
        if (!name || !text || !Number.isInteger(rating) || rating < 1 || rating > 5) {
          return;
        }

        const all = this.all();

        all[id] = Array.isArray(all[id]) ? all[id] : [];

        all[id].push({
          name,
          rating,
          text,
          createdAt: new Date().toISOString()
        });

        write(this.key, all);

        form.reset();

        this.render(id);

        window.showToast?.(
          lang() === "ar"
            ? "شكراً، تم حفظ تقييمك."
            : "Thanks, your review was saved."
        );
      });
    }
  };


  // ================= ORDERS MANAGER =================

  window.OrdersManager = {
    key: "appleStoreOrders",

    // Get saved orders.
    get() {
      return read(this.key);
    },

    // Render customer orders.
    render() {
      const host = document.getElementById("ordersList");

      if (!host) return;

      const orders = this.get();

      if (!orders.length) {
        host.innerHTML = `
          <div class="empty-state">
            <div class="empty-icon">▤</div>
            <h3>${tr("ordersEmpty")}</h3>
            <a class="btn-primary" href="index.html#catalogSection">
              ${tr("heroExploreBtn")}
            </a>
          </div>
        `;

        return;
      }

      host.innerHTML = orders.map((order) => {
        const date = new Date(order.createdAt);

        const dateText = Number.isNaN(date.getTime())
          ? ""
          : date.toLocaleDateString(
              lang() === "ar" ? "ar-EG" : "en-US"
            );

        const total = order.currency === "USD"
          ? `$${Number(order.totals?.usd || 0).toLocaleString("en-US")}`
          : `${Number(order.totals?.egp || 0).toLocaleString("en-US")} ${
              lang() === "ar" ? "ج.م" : "EGP"
            }`;

        const items = Array.isArray(order.items) ? order.items : [];

        return `
          <article class="order-card">

            <div class="order-card-head">

              <div>
                <span class="status-pill">
                  ${tr("orderStatusReceived")}
                </span>

                <h3>${esc(order.id)}</h3>
              </div>

              <div class="order-date">
                ${tr("orderDate")}: ${esc(dateText)}
              </div>

            </div>

            <div class="order-lines">
              ${items.map((item) => `
                <div class="order-line">

                  <img
                    src="${esc(item.image)}"
                    alt=""
                    loading="lazy"
                    decoding="async"
                  >

                  <span>
                    ${esc(item.name?.[lang()] || item.productId)}
                    · ${esc(item.color?.[lang()] || "")}
                    · ${esc(item.storage || "")}
                    × ${Number(item.qty) || 1}
                  </span>

                </div>
              `).join("")}
            </div>

            <div class="order-card-foot">

              <span>
                ${esc(order.customer?.city || "")}
                · ${esc(order.payment || "")}
              </span>

              <strong>
                ${tr("orderTotal")}: ${total}
              </strong>

            </div>

          </article>
        `;
      }).join("");
    }
  };


  // ================= CONTACT MANAGER =================

  window.ContactManager = {
    // Initialize the contact form.
    init() {
      const form = document.getElementById("contactForm");

      if (!form || form.dataset.ready) return;

      form.dataset.ready = "1";

      form.addEventListener("submit", (event) => {
        event.preventDefault();

        const entry = {
          name: form.contactName.value.trim(),
          email: form.contactEmail.value.trim(),
          message: form.contactMessage.value.trim(),
          createdAt: new Date().toISOString()
        };

        // Validate form fields.
        if (!entry.name || !entry.email || !entry.message) return;

        const messages = read("appleStoreMessages");

        messages.unshift(entry);

        write("appleStoreMessages", messages);

        form.reset();

        const success = document.getElementById("contactSuccess");

        if (success) {
          success.hidden = false;
        }

        window.showToast?.(tr("messageSaved"));
      });
    }
  };


  // ================= NEWSLETTER MANAGER =================

  window.NewsletterManager = {
    // Initialize all newsletter forms.
    init() {
      document.querySelectorAll(".newsletter-form").forEach((form) => {
        if (form.dataset.ready) return;

        form.dataset.ready = "1";

        form.addEventListener("submit", (event) => {
          event.preventDefault();

          const input = form.querySelector('input[type="email"]');

          if (!input?.value.trim() || !input.checkValidity()) return;

          const emails = read("appleStoreSubscribers");

          const email = input.value.trim().toLowerCase();

          if (!emails.includes(email)) {
            emails.push(email);
            write("appleStoreSubscribers", emails);
          }

          form.reset();

          window.showToast?.(tr("messageSaved"));
        });
      });
    }
  };


  // ================= GLOBAL CLICK EVENTS =================

  document.addEventListener("click", (event) => {
    // Handle wishlist buttons.
    const wish = event.target.closest("[data-wishlist]");

    if (wish) {
      event.preventDefault();

      const id = wish.dataset.wishlist;

      window.WishlistManager.toggle(id);

      wish.classList.toggle(
        "is-active",
        window.WishlistManager.has(id)
      );
    }

    // Handle remove wishlist buttons.
    const removeWish = event.target.closest("[data-remove-wishlist]");

    if (removeWish) {
      window.WishlistManager.toggle(removeWish.dataset.removeWishlist);
    }
  });


  // ================= INITIALIZE FEATURES =================

  document.addEventListener("DOMContentLoaded", () => {
    // Initialize wishlist.
    window.WishlistManager.updateBadge();
    window.WishlistManager.render();

    // Initialize orders.
    window.OrdersManager.render();

    // Initialize forms.
    window.ContactManager.init();
    window.NewsletterManager.init();

    // Initialize reviews.
    window.ReviewsManager.init();

    // Highlight the active navigation link.
    document.querySelectorAll("[data-nav]").forEach((link) => {
      const page = location.pathname.split("/").pop() || "index.html";

      const map = {
        home: "index.html",
        orders: "orders.html",
        about: "about.html",
        contact: "contact.html",
        faq: "faq.html"
      };

      if (map[link.dataset.nav] === page) {
        link.classList.add("active");
      }
    });
  });

})();
