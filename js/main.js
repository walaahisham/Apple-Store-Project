
// ================= CATEGORY LABELS =================

// Display category names in a readable format.
const CATEGORY_LABELS = {
  iphone: "iPhone",
  mac: "MacBook",
  ipad: "iPad"
};

// Return the display name of a product category.
function categoryLabel(cat) {
  return CATEGORY_LABELS[cat] || cat;
}


// ================= GLOBAL PAGE STATE =================

// Store the currently selected category.
let activeCategory = "all";

// Store the selected color on the product details page.
let selectedDetailColor = 0;

// Store the selected storage option.
let selectedDetailStorage = "";


// ================= RENDER PRODUCTS GRID =================

// Display products based on category, search, stock, and sorting filters.
function renderProductsGrid() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  const lang = window.StoreState.getLang();

  // Get the current filter values.
  const searchVal = (
    document.getElementById("searchInput")?.value || ""
  ).trim().toLowerCase();

  const stockVal =
    document.getElementById("stockFilter")?.value || "all";

  const sortVal =
    document.getElementById("sortFilter")?.value || "featured";

  const emptyState = document.getElementById("emptyState");
  const resultsText = document.getElementById("resultsCountText");


  // Filter products according to the selected options.
  let filtered = window.PRODUCTS.filter((p) => {

    // Check whether the product matches the selected category.
    const matchCategory =
      activeCategory === "all" || p.category === activeCategory;

    // Check product availability.
    const matchStock =
      stockVal === "all" ||
      (stockVal === "available" && p.inStock) ||
      (stockVal === "unavailable" && !p.inStock);

    // Prepare product information for searching.
    const searchableText = `
      ${p.name.ar}
      ${p.name.en}
      ${p.tagline.ar}
      ${p.tagline.en}
      ${p.specs.chip.ar}
      ${p.specs.chip.en}
      ${p.category}
    `.toLowerCase();

    // Check whether the search text matches the product.
    const matchSearch =
      !searchVal || searchableText.includes(searchVal);

    return matchCategory && matchStock && matchSearch;
  });


  // Sort products by price.
  if (sortVal === "price-asc") {
    filtered.sort((a, b) => a.priceEGP - b.priceEGP);

  } else if (sortVal === "price-desc") {
    filtered.sort((a, b) => b.priceEGP - a.priceEGP);
  }


  // Update the number of displayed products.
  if (resultsText) {
    resultsText.textContent =
      `${window.StoreState.t("resultsCount")} ${filtered.length}`;
  }


  // Display the empty state if no products match the filters.
  if (filtered.length === 0) {
    grid.innerHTML = "";

    if (emptyState) {
      emptyState.hidden = false;
    }

    return;
  }

  if (emptyState) {
    emptyState.hidden = true;
  }


  // Generate the HTML for each product card.
  grid.innerHTML = filtered
    .map((product) => {

      // Generate the available color options.
      const swatchesHTML = product.colors
        .map(
          (c, idx) => `
            <span
              class="swatch-dot ${idx === 0 ? "active" : ""}"
              style="background-color: ${c.hex};"
              title="${c.name[lang]}"
              data-img="${c.image}">
            </span>
          `
        )
        .join("");


      // Return the complete product card.
      return `
        <article class="product-card" data-id="${product.id}">

          <div>

            <!-- Product category and availability badges -->
            <div class="card-top-badges">

              <span class="category-badge">
                ${categoryLabel(product.category)}
              </span>

              <span class="stock-badge ${product.inStock ? "in-stock" : "out-stock"}">
                ${
                  product.inStock
                    ? window.StoreState.t("inStock")
                    : window.StoreState.t("outOfStock")
                }
              </span>

            </div>


            <!-- Product image -->
            <a href="product.html?id=${product.id}" class="img-wrapper">

              <img
                src="${product.defaultImage}"
                alt="${product.name[lang]}"
                loading="lazy"
                decoding="async">

            </a>


            <!-- Product name and description -->
            <h2 class="card-title">
              <a href="product.html?id=${product.id}">
                ${product.name[lang]}
              </a>
            </h2>

            <p class="card-tagline">
              ${product.tagline[lang]}
            </p>


            <!-- Product color options -->
            <div class="card-swatches">
              ${swatchesHTML}
            </div>

          </div>


          <div>

            <!-- Product price -->
            <div class="card-price">
              ${window.StoreState.formatPrice(product)}
            </div>


            <!-- Quick product actions -->
            <div class="card-quick-actions">

              <button
                type="button"
                class="quick-action"
                data-wishlist="${product.id}"
                aria-label="Add to wishlist"
                title="Add to wishlist">
                ♡
              </button>

            </div>


            <!-- Product action buttons -->
            <div class="card-actions">

              <button
                type="button"
                class="btn-primary"
                ${!product.inStock ? "disabled" : ""}
                onclick="CartManager.addItem('${product.id}', 0)">

                ${window.StoreState.t("addToCart")}

              </button>

              <a
                href="product.html?id=${product.id}"
                class="btn-outline btn-details">

                ${window.StoreState.t("viewDetails")}

              </a>

            </div>

          </div>

        </article>
      `;
    })
    .join("");


  // Attach click events after generating the product cards.
  attachCardInteractions();
}


// ================= PRODUCT CARD INTERACTIONS =================

// Handle color selection inside product cards.
function attachCardInteractions() {

  document.querySelectorAll(".product-card").forEach((card) => {

    const imgEl = card.querySelector("img");


    // Add click events to all color options.
    card.querySelectorAll(".swatch-dot").forEach((dot) => {

      dot.addEventListener("click", (e) => {
        e.preventDefault();

        // Do nothing if the selected color is already active.
        if (dot.classList.contains("active")) return;


        // Remove the active class from all color options.
        card.querySelectorAll(".swatch-dot").forEach((d) => {
          d.classList.remove("active");
        });


        // Activate the selected color.
        dot.classList.add("active");


        // Update the product image.
        const newImg = dot.getAttribute("data-img");

        if (imgEl && newImg) {
          imgEl.src = newImg;
        }

      });

    });

  });

}



// ================= RELATED PRODUCTS =================

// Display related products with fallback products when needed.
function renderRelatedProducts(product) {

  const lang = window.StoreState.getLang();

  // Get products from the same category first.
  const sameCategory = window.PRODUCTS.filter(
    (item) =>
      item.category === product.category &&
      item.id !== product.id
  );

  // Add other products if the same category has fewer than three.
  const otherProducts = window.PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      item.category !== product.category
  );

  const relatedProducts = [
    ...sameCategory,
    ...otherProducts
  ].slice(0, 3);

  if (relatedProducts.length === 0) return "";

  return `
    <section class="related-products-section">

      <div class="related-products-heading">
        <span class="related-eyebrow">
          ${lang === "ar" ? "اكتشف المزيد" : "DISCOVER MORE"}
        </span>

        <h2>
          ${lang === "ar" ? "قد يعجبك أيضاً" : "You May Also Like"}
        </h2>

        <p>
          ${
            lang === "ar"
              ? "اكتشف المزيد من أجهزتنا المميزة"
              : "Explore more products from our collection."
          }
        </p>
      </div>

      <div class="related-products-grid">

        ${relatedProducts.map((item) => `
          <article class="related-product-card">

            <a
              href="product.html?id=${item.id}"
              class="related-product-image">

              <img
                src="${item.defaultImage}"
                alt="${item.name[lang]}"
                loading="lazy"
                decoding="async">

            </a>

            <div class="related-product-info">

              <span class="related-product-category">
                ${categoryLabel(item.category)}
              </span>

              <h3>
                <a href="product.html?id=${item.id}">
                  ${item.name[lang]}
                </a>
              </h3>

              <p>
                ${item.tagline[lang]}
              </p>

              <div class="related-product-bottom">

                <strong>
                  ${window.StoreState.formatPrice(item)}
                </strong>

                <a
                  href="product.html?id=${item.id}"
                  class="related-view-link"
                  aria-label="${window.StoreState.t("viewDetails")}">
                  ${lang === "ar" ? "التفاصيل ←" : "View Details →"}
                </a>

              </div>

            </div>

          </article>
        `).join("")}

      </div>

    </section>
  `;
}


// ================= PRODUCT DETAILS PAGE =================

// Display the details of the selected product.
function renderProductDetailPage(animatePaint = false) {

  const container = document.getElementById("productDetailContainer");
  if (!container) return;


  // Get the product ID from the page URL.
  const params = new URLSearchParams(window.location.search);

  const productId =
    params.get("id") || window.PRODUCTS[0].id;


  // Find the selected product.
  // Use the first product as a fallback if the ID is invalid.
  const product =
    window.PRODUCTS.find((p) => p.id === productId) ||
    window.PRODUCTS[0];


  const lang = window.StoreState.getLang();


  // Make sure the selected storage option exists.
  if (
    !selectedDetailStorage ||
    !product.storageOptions.includes(selectedDetailStorage)
  ) {
    selectedDetailStorage = product.storageOptions[0];
  }


  // Make sure the selected color index is valid.
  if (selectedDetailColor >= product.colors.length) {
    selectedDetailColor = 0;
  }


  // Get the currently selected color.
  const activeColorObj = product.colors[selectedDetailColor];


  // Check whether the product and selected color are available.
  const isAvailable =
    product.inStock && activeColorObj.available;


  // Generate the product details page.
  container.innerHTML = `

    <!-- Product image gallery -->
    <div class="detail-gallery">

      <div
        class="paint-overlay ${animatePaint ? "is-painting" : ""}"
        style="--paint-color: ${activeColorObj.hex};">
      </div>

      <img
        src="${activeColorObj.image}"
        alt="${product.name[lang]}"
        id="detailMainImg"
        class="${animatePaint ? "detail-img-painted" : ""}">

    </div>


    <!-- Product information -->
    <div class="detail-info">

      <span class="category-badge">
        ${categoryLabel(product.category)}
      </span>

      <h1>
        ${product.name[lang]}
      </h1>

      <p style="color: var(--text-secondary);">
        ${product.tagline[lang]}
      </p>


      <!-- Product price -->
      <div class="detail-price">
        ${window.StoreState.formatPrice(product)}
      </div>


      <!-- Product availability -->
      <div>

        <span class="stock-badge ${isAvailable ? "in-stock" : "out-stock"}">

          ${
            isAvailable
              ? window.StoreState.t("inStock")
              : window.StoreState.t("outOfStock")
          }

        </span>

      </div>


      <!-- Color selection -->
      <div class="option-block">

        <label>
          ${window.StoreState.t("selectColor")}

          <strong>
            ${activeColorObj.name[lang]}
          </strong>
        </label>


        <div class="color-options-list">

          ${product.colors
            .map(
              (c, idx) => `
                <button
                  type="button"
                  class="color-choice-btn ${idx === selectedDetailColor ? "selected" : ""}"
                  onclick="selectDetailColorOption(${idx})">

                  <span
                    class="color-circle"
                    style="background:${c.hex};">
                  </span>

                  <span>
                    ${c.name[lang]}
                  </span>

                </button>
              `
            )
            .join("")}

        </div>

      </div>


      <!-- Storage selection -->
      <div class="option-block">

        <label>
          ${window.StoreState.t("selectStorage")}
        </label>


        <div class="storage-options-list">

          ${product.storageOptions
            .map(
              (st) => `
                <button
                  type="button"
                  class="storage-choice-btn ${st === selectedDetailStorage ? "selected" : ""}"
                  onclick="selectDetailStorageOption('${st}')">

                  ${st}

                </button>
              `
            )
            .join("")}

        </div>

      </div>


      <!-- Product action buttons -->
      <div class="detail-cta-row">

        <button
          type="button"
          class="btn-primary"
          ${!isAvailable ? "disabled" : ""}
          onclick="CartManager.addItem('${product.id}', ${selectedDetailColor}, '${selectedDetailStorage}')">

          ${window.StoreState.t("addToCart")}

        </button>


        <button
          type="button"
          class="btn-outline"
          data-wishlist="${product.id}">

          ${window.StoreState.t("navWishlist")}

        </button>

      </div>


      <!-- Technical specifications -->
      <table class="specs-table">

        <tr>
          <th>${window.StoreState.t("specChip")}</th>
          <td>${product.specs.chip[lang]}</td>
        </tr>

        <tr>
          <th>${window.StoreState.t("specDisplay")}</th>
          <td>${product.specs.display[lang]}</td>
        </tr>

        <tr>
          <th>${window.StoreState.t("specCamera")}</th>
          <td>${product.specs.camera[lang]}</td>
        </tr>

        <tr>
          <th>${window.StoreState.t("specBattery")}</th>
          <td>${product.specs.battery[lang]}</td>
        </tr>

        <tr>
          <th>${window.StoreState.t("specRam")}</th>
          <td>${product.specs.ram[lang]}</td>
        </tr>

      </table>

    </div>


    <!-- Customer reviews section -->
    <section class="reviews-section">

      <div class="reviews-heading">

        <div>

          <span class="hero-eyebrow">
            CUSTOMER VOICES
          </span>

          <h2>
            ${lang === "ar" ? "تقييمات العملاء" : "Customer Reviews"}
          </h2>

        </div>

        <strong id="reviewsSummary">—</strong>

      </div>


      <!-- Reviews are rendered by ReviewsManager -->
      <div id="reviewsList" class="reviews-list"></div>


      <!-- Customer review form -->
      <form id="reviewForm" class="review-form review-form-inline">

        <input
          type="hidden"
          id="reviewProductId"
          value="${product.id}">


        <label for="reviewName">
          ${lang === "ar" ? "اسمك" : "Your name"}
        </label>

        <input
          id="reviewName"
          maxlength="50"
          required>


        <label for="reviewRating">
          ${lang === "ar" ? "التقييم" : "Rating"}
        </label>

        <select
          id="reviewRating"
          class="custom-select"
          required>

          <option value="5">★★★★★</option>
          <option value="4">★★★★☆</option>
          <option value="3">★★★☆☆</option>
          <option value="2">★★☆☆☆</option>
          <option value="1">★☆☆☆☆</option>

        </select>


        <label for="reviewText">
          ${lang === "ar" ? "اكتب رأيك" : "Write a review"}
        </label>

        <textarea
          id="reviewText"
          rows="3"
          maxlength="500"
          required>
        </textarea>


        <button class="btn-primary" type="submit">
          ${lang === "ar" ? "إرسال التقييم" : "Submit Review"}
        </button>

      </form>

    </section>


    <!-- Related products section -->
    ${renderRelatedProducts(product)}

  `;


  // Initialize the reviews section after rendering the page.
  window.ReviewsManager?.init();

}


// ================= PRODUCT COLOR SELECTION =================

// Update the selected product color.
window.selectDetailColorOption = function (idx) {

  if (selectedDetailColor === idx) return;

  selectedDetailColor = idx;

  // Re-render the details page with the color animation.
  renderProductDetailPage(true);

};


// ================= PRODUCT STORAGE SELECTION =================

// Update the selected storage option.
window.selectDetailStorageOption = function (storage) {

  selectedDetailStorage = storage;

  // Re-render the details page without the color animation.
  renderProductDetailPage(false);

};


// ================= REFRESH PAGE UI =================

// Refresh dynamic page sections after language, theme, or currency changes.
window.refreshPageUI = function () {

  renderProductsGrid();

  renderProductDetailPage(false);

  CartManager.renderCartPage();


  // Refresh wishlist and orders sections when available.
  window.WishlistManager?.updateBadge();

  window.OrdersManager?.render();

  window.WishlistManager?.render();

};


// ================= DOM CONTENT LOADED =================

// Run page initialization after the HTML document is loaded.
document.addEventListener("DOMContentLoaded", () => {

  // Initialize cart information and checkout form.
  CartManager.updateBadge();

  CartManager.initCheckoutForm();


  // ================= LANGUAGE SWITCHER =================

  // The language is applied by i18n.js.
  document.querySelectorAll(".js-lang").forEach((btn) => {

    btn.addEventListener("click", () => {

      const next =
        window.StoreState.getLang() === "ar" ? "en" : "ar";

      window.StoreState.setLang(next);

    });

  });


  // ================= CURRENCY SWITCHER =================

  document.querySelectorAll(".js-currency").forEach((btn) => {

    btn.addEventListener("click", () => {

      const next =
        window.StoreState.getCurrency() === "EGP" ? "USD" : "EGP";

      window.StoreState.setCurrency(next);

    });

  });


  // ================= THEME SWITCHER =================

  document.querySelectorAll(".js-theme").forEach((btn) => {

    btn.addEventListener("click", () => {

      const next =
        window.StoreState.getTheme() === "light" ? "dark" : "light";

      window.StoreState.setTheme(next);

    });

  });


  // ================= RESPONSIVE NAVIGATION =================

  const menuButton = document.getElementById("mobileMenuBtn");

  const navMenu = document.getElementById("navLinks");


  // Close the mobile navigation menu.
  const closeNavigation = () => {

    if (!navMenu || !menuButton) return;

    navMenu.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");

    menuButton.setAttribute("aria-label", "Open menu");

    menuButton.textContent = "☰";

  };


  // Toggle the mobile navigation menu.
  menuButton?.addEventListener("click", (event) => {

    event.stopPropagation();

    if (!navMenu) return;

    const isOpen = navMenu.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close menu" : "Open menu"
    );

    menuButton.textContent = isOpen ? "✕" : "☰";

  });


  // Close the navigation menu when a link is clicked.
  navMenu?.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      closeNavigation();

      const parentDropdown = link.closest(".nav-dropdown");

      if (parentDropdown) {
        parentDropdown.open = false;
      }

    });

  });


  // Close the navigation menu when clicking outside it.
  document.addEventListener("click", (event) => {

    if (!navMenu?.classList.contains("open")) return;

    if (
      navMenu.contains(event.target) ||
      menuButton?.contains(event.target)
    ) {
      return;
    }

    closeNavigation();

  });


  // Close the navigation menu and dropdowns using the Escape key.
  document.addEventListener("keydown", (event) => {

    if (event.key !== "Escape") return;

    closeNavigation();

    navMenu?.querySelectorAll(".nav-dropdown[open]").forEach((dropdown) => {
      dropdown.open = false;
    });

  });


  // ================= CURRENT PAGE NAVIGATION =================

  // Get the current HTML page name from the URL.
  const currentPage = (
    window.location.pathname.split("/").pop() || "index.html"
  ).toLowerCase();


  // Highlight the active navigation link.
  navMenu?.querySelectorAll("[data-nav]").forEach((link) => {

    const targetPage = (link.getAttribute("href") || "")
      .split("/")
      .pop()
      .toLowerCase();

    const isCurrent = targetPage === currentPage;

    link.classList.toggle("active", isCurrent);


    // Add the accessibility attribute to the active link.
    if (isCurrent) {

      link.setAttribute("aria-current", "page");

    } else {

      link.removeAttribute("aria-current");

    }

  });


  // Close the mobile navigation when switching to desktop width.
  window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {
      closeNavigation();
    }

  });


  // ================= CATEGORY NAVIGATION LINKS =================

  // Handle category links from the navigation dropdown.
  document.querySelectorAll("[data-category-link]").forEach((link) => {

    link.addEventListener("click", () => {

      const category = link.dataset.categoryLink;

      // Save the selected category for the next page load.
      sessionStorage.setItem("appleStoreCategory", category);


      // Apply the category immediately if the user is already on the home page.
      if (
        (location.pathname.split("/").pop() || "index.html") === "index.html"
      ) {

        activeCategory = category;

        document.querySelectorAll(".cat-tab").forEach((tab) => {

          tab.classList.toggle(
            "active",
            tab.dataset.category === category
          );

        });

        renderProductsGrid();

      }

    });

  });


  // ================= RESTORE SAVED CATEGORY =================

  // Read the previously selected category.
  const savedCategory = sessionStorage.getItem("appleStoreCategory");

  if (savedCategory) {

    activeCategory = savedCategory;

    document.querySelectorAll(".cat-tab").forEach((tab) => {

      tab.classList.toggle(
        "active",
        tab.dataset.category === savedCategory
      );

    });

    // Remove the saved category after restoring it.
    sessionStorage.removeItem("appleStoreCategory");

  }


  // ================= PRODUCT SEARCH =================

  const searchInput = document.getElementById("searchInput");

  const clearSearchBtn = document.getElementById("clearSearchBtn");


  // Update the product grid while typing.
  if (searchInput) {

    searchInput.addEventListener("input", () => {

      if (clearSearchBtn) {
        clearSearchBtn.hidden = !searchInput.value;
      }

      renderProductsGrid();

    });

  }


  // Clear the search input and display all matching products again.
  clearSearchBtn?.addEventListener("click", () => {

    searchInput.value = "";

    clearSearchBtn.hidden = true;

    renderProductsGrid();

  });


  // ================= CATEGORY FILTER TABS =================

  document.querySelectorAll(".cat-tab").forEach((tab) => {

    tab.addEventListener("click", () => {

      // Remove the active class from all category tabs.
      document.querySelectorAll(".cat-tab").forEach((t) => {
        t.classList.remove("active");
      });


      // Activate the selected category tab.
      tab.classList.add("active");

      activeCategory = tab.getAttribute("data-category");


      // Refresh the product grid.
      renderProductsGrid();

    });

  });


  // ================= STOCK AND SORT FILTERS =================

  // Update products when the stock filter changes.
  document
    .getElementById("stockFilter")
    ?.addEventListener("change", renderProductsGrid);


  // Update products when the sorting option changes.
  document
    .getElementById("sortFilter")
    ?.addEventListener("change", renderProductsGrid);


  // ================= RESET ALL FILTERS =================

  document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {

    // Reset the active category.
    activeCategory = "all";


    // Remove the active class from all category tabs.
    document.querySelectorAll(".cat-tab").forEach((t) => {
      t.classList.remove("active");
    });


    // Activate the All category tab.
    document
      .querySelector('.cat-tab[data-category="all"]')
      ?.classList.add("active");


    // Clear the search input.
    if (searchInput) {
      searchInput.value = "";
    }

    if (clearSearchBtn) {
      clearSearchBtn.hidden = true;
    }


    // Reset stock and sorting filters.
    const stockFilter = document.getElementById("stockFilter");

    const sortFilter = document.getElementById("sortFilter");

    if (stockFilter) {
      stockFilter.value = "all";
    }

    if (sortFilter) {
      sortFilter.value = "featured";
    }


    // Display the complete product list again.
    renderProductsGrid();

  });

});
