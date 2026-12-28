/* ==========================================================================
   Ampera Electronics - shop page
   Live search, category filters, price filter and sorting.
   ========================================================================== */

(function () {
  "use strict";

  var grid = document.getElementById("product-grid");
  if (!grid || typeof PRODUCTS === "undefined" || !window.Ampera) return;

  var searchInput = document.getElementById("search");
  var sortSelect = document.getElementById("sort");
  var priceInput = document.getElementById("max-price");
  var priceValue = document.getElementById("max-price-value");
  var countEl = document.getElementById("results-count");
  var resetButtons = document.querySelectorAll("[data-reset-filters]");
  var categoryInputs = Array.prototype.slice.call(
    document.querySelectorAll('input[name="category"]')
  );

  var PRICE_TOP = 40000;
  var state = { query: "", categories: [], maxPrice: PRICE_TOP, sort: "featured" };

  /* ---------- card markup ---------- */
  function cardHTML(product) {
    var badge = product.badge
      ? '<span class="badge badge--' + product.badge.toLowerCase().replace(/\s+/g, "-") + '">' +
        product.badge + "</span>"
      : "";
    var oldPrice = product.oldPrice ? "<s>" + Ampera.money(product.oldPrice) + "</s>" : "";

    return (
      '<article class="product-card">' +
        '<a class="product-media" href="product.html?id=' + product.id + '">' +
          '<img src="' + product.image + '" alt="' + product.alt + '" width="800" height="800" loading="lazy">' +
          badge +
        "</a>" +
        '<div class="product-body">' +
          '<p class="product-cat">' + Ampera.categoryName(product.category) + "</p>" +
          '<h3 class="product-title"><a href="product.html?id=' + product.id + '">' +
            product.name + "</a></h3>" +
          '<p class="rating"><span class="stars" aria-hidden="true">' + Ampera.stars(product.rating) +
            '</span><span>' + product.rating.toFixed(1) + "</span>" +
            '<span class="muted">(' + product.reviews + ")</span></p>" +
          '<div class="product-foot">' +
            '<p class="price">' + Ampera.money(product.price) + oldPrice + "</p>" +
            '<button class="btn btn--sm" type="button" data-add-to-cart="' + product.id + '">Add to cart</button>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  /* ---------- filtering ---------- */
  function matches(product) {
    var query = state.query.trim().toLowerCase();
    if (query) {
      var haystack = (product.name + " " + product.short + " " + Ampera.categoryName(product.category) +
        " " + product.features.join(" ")).toLowerCase();
      if (haystack.indexOf(query) === -1) return false;
    }
    if (state.categories.length && state.categories.indexOf(product.category) === -1) return false;
    if (product.price > state.maxPrice) return false;
    return true;
  }

  function sorted(list) {
    var copy = list.slice();
    switch (state.sort) {
      case "price-asc":
        copy.sort(function (a, b) { return a.price - b.price; });
        break;
      case "price-desc":
        copy.sort(function (a, b) { return b.price - a.price; });
        break;
      case "rating":
        copy.sort(function (a, b) { return b.rating - a.rating; });
        break;
      case "name":
        copy.sort(function (a, b) { return a.name.localeCompare(b.name); });
        break;
      default:
        break;
    }
    return copy;
  }

  function emptyHTML() {
    return (
      '<div class="empty-state">' +
        "<h3>No products match those filters</h3>" +
        "<p>Try a different word, widen the price range, or clear the filters to see all " +
        PRODUCTS.length + " products.</p>" +
        '<button class="btn btn--ghost" type="button" data-reset-filters>Clear filters</button>' +
      "</div>"
    );
  }

  function render() {
    var results = sorted(PRODUCTS.filter(matches));
    grid.innerHTML = results.length
      ? results.map(cardHTML).join("")
      : emptyHTML();

    if (countEl) {
      countEl.innerHTML = "Showing <strong>" + results.length + "</strong> of " +
        PRODUCTS.length + " products";
    }
  }

  /* ---------- filter state ---------- */
  function readCategories() {
    state.categories = categoryInputs.filter(function (input) { return input.checked; })
      .map(function (input) { return input.value; });
  }

  function updatePriceLabel() {
    if (!priceInput || !priceValue) return;
    var value = parseInt(priceInput.value, 10);
    priceValue.textContent = value >= PRICE_TOP ? "Any price" : "Up to " + Ampera.money(value);
  }

  function syncUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      if (state.categories.length === 1) params.set("category", state.categories[0]);
      else params.delete("category");
      if (state.query) params.set("q", state.query);
      else params.delete("q");
      var query = params.toString();
      var url = window.location.pathname + (query ? "?" + query : "");
      window.history.replaceState(null, "", url);
    } catch (error) {
      /* file:// pages can refuse this; filtering still works */
    }
  }

  function applyFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      var category = params.get("category");
      if (category) {
        categoryInputs.forEach(function (input) {
          if (input.value === category) input.checked = true;
        });
      }
      var query = params.get("q");
      if (query && searchInput) searchInput.value = query;
    } catch (error) {
      /* ignore */
    }
    readCategories();
    state.query = searchInput ? searchInput.value : "";
  }

  /* ---------- category counts ---------- */
  document.querySelectorAll("[data-count-for]").forEach(function (node) {
    var slug = node.getAttribute("data-count-for");
    var total = PRODUCTS.filter(function (p) { return p.category === slug; }).length;
    node.textContent = "(" + total + ")";
  });

  /* ---------- events ---------- */
  if (searchInput) {
    var timer = null;
    searchInput.addEventListener("input", function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        state.query = searchInput.value;
        render();
        syncUrl();
      }, 140);
    });
  }

  categoryInputs.forEach(function (input) {
    input.addEventListener("change", function () {
      readCategories();
      render();
      syncUrl();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      state.sort = sortSelect.value;
      render();
    });
  }

  if (priceInput) {
    priceInput.addEventListener("input", function () {
      state.maxPrice = parseInt(priceInput.value, 10);
      updatePriceLabel();
      render();
    });
  }

  function resetFilters() {
    state.query = "";
    state.categories = [];
    state.maxPrice = PRICE_TOP;
    state.sort = "featured";
    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "featured";
    if (priceInput) priceInput.value = String(PRICE_TOP);
    categoryInputs.forEach(function (input) { input.checked = false; });
    updatePriceLabel();
    render();
    syncUrl();
  }

  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-reset-filters]")) resetFilters();
  });

  /* ---------- start ---------- */
  applyFromUrl();
  if (priceInput) {
    priceInput.value = String(PRICE_TOP);
    state.maxPrice = PRICE_TOP;
  }
  updatePriceLabel();
  render();
})();
