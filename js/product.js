/* ==========================================================================
   Ampera Electronics - product detail page
   Reads ?id= from the URL, fills the page, runs the tabs and the quantity box.
   ========================================================================== */

(function () {
  "use strict";

  var detail = document.getElementById("product-detail");
  var missing = document.getElementById("product-missing");
  if (!detail || typeof PRODUCTS === "undefined" || !window.Ampera) return;

  var params = new URLSearchParams(window.location.search);
  var product = Ampera.findProduct(params.get("id") || "");

  function setText(id, value) {
    var node = document.getElementById(id);
    if (node) node.textContent = value;
  }

  function showMissing() {
    detail.hidden = true;
    if (missing) missing.hidden = false;
    document.title = "Product not found | Ampera Electronics";
  }

  if (!product) {
    showMissing();
    return;
  }

  /* ---------- header + meta ---------- */
  document.title = product.name + " | Ampera Electronics";
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", product.short);

  /* ---------- breadcrumb ---------- */
  var crumbCategory = document.getElementById("crumb-category");
  if (crumbCategory) {
    crumbCategory.innerHTML = '<a href="products.html?category=' + product.category + '">' +
      Ampera.categoryName(product.category) + "</a>";
  }
  setText("crumb-name", product.name);

  /* ---------- media and title block ---------- */
  var image = document.getElementById("pd-image");
  if (image) {
    image.src = product.image;
    image.alt = product.alt;
  }
  setText("pd-category", Ampera.categoryName(product.category));
  setText("pd-title", product.name);
  setText("pd-short", product.short);
  setText("pd-price", Ampera.money(product.price));

  var oldPrice = document.getElementById("pd-old");
  var save = document.getElementById("pd-save");
  if (product.oldPrice) {
    if (oldPrice) {
      oldPrice.textContent = Ampera.money(product.oldPrice);
      oldPrice.hidden = false;
    }
    if (save) {
      var percent = Math.round((1 - product.price / product.oldPrice) * 100);
      save.textContent = "Save " + percent + "%";
      save.hidden = false;
    }
  } else {
    if (oldPrice) oldPrice.hidden = true;
    if (save) save.hidden = true;
  }

  setText("pd-rating", Ampera.stars(product.rating));
  setText("pd-rating-value", product.rating.toFixed(1));
  setText("pd-reviews", "(" + product.reviews + " reviews)");
  setText("pd-stock", product.stock > 5 ? "In stock, ships in 24 hours" :
    "Only " + product.stock + " left in stock");

  var badge = document.getElementById("pd-badge");
  if (badge) {
    if (product.badge) {
      badge.textContent = product.badge;
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  /* ---------- description + features ---------- */
  var desc = document.getElementById("pd-description");
  if (desc) {
    desc.innerHTML = product.description.map(function (paragraph) {
      return "<p>" + paragraph + "</p>";
    }).join("");
  }

  var features = document.getElementById("pd-features");
  if (features) {
    features.innerHTML = product.features.map(function (feature) {
      return "<li>" + feature + "</li>";
    }).join("");
  }

  /* ---------- specifications ---------- */
  var specs = document.getElementById("pd-specs");
  if (specs) {
    specs.innerHTML = product.specs.map(function (row) {
      return "<tr><th scope=\"row\">" + row[0] + "</th><td>" + row[1] + "</td></tr>";
    }).join("");
  }

  /* ---------- reviews ---------- */
  var reviews = document.getElementById("pd-review-list");
  if (reviews) {
    reviews.innerHTML = product.reviewList.map(function (review) {
      return '<article class="review">' +
        '<div class="review-head"><strong>' + review.name + "</strong>" +
        '<span class="stars" aria-hidden="true">' + Ampera.stars(review.rating) + "</span>" +
        "<time>" + review.date + "</time></div>" +
        "<p>" + review.text + "</p></article>";
    }).join("");
  }

  /* ---------- tabs ---------- */
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll(".tab-btn"));
  function selectTab(button) {
    tabButtons.forEach(function (other) {
      var panel = document.getElementById(other.getAttribute("aria-controls"));
      var active = other === button;
      other.setAttribute("aria-selected", active ? "true" : "false");
      other.setAttribute("tabindex", active ? "0" : "-1");
      if (panel) panel.hidden = !active;
    });
  }
  tabButtons.forEach(function (button, index) {
    button.addEventListener("click", function () { selectTab(button); });
    button.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      var next = event.key === "ArrowRight" ? index + 1 : index - 1;
      if (next < 0) next = tabButtons.length - 1;
      if (next >= tabButtons.length) next = 0;
      tabButtons[next].focus();
      selectTab(tabButtons[next]);
    });
  });

  /* ---------- quantity ---------- */
  var qtyInput = document.getElementById("qty");
  function clampQty(value) {
    var number = parseInt(value, 10);
    if (isNaN(number) || number < 1) number = 1;
    if (number > product.stock) number = product.stock;
    return number;
  }
  document.querySelectorAll("[data-qty-step]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (!qtyInput) return;
      var step = parseInt(button.getAttribute("data-qty-step"), 10);
      qtyInput.value = String(clampQty(parseInt(qtyInput.value, 10) + step));
    });
  });
  if (qtyInput) {
    qtyInput.addEventListener("change", function () {
      qtyInput.value = String(clampQty(qtyInput.value));
    });
  }

  /* ---------- add to cart / buy now ---------- */
  var addButton = document.getElementById("add-to-cart");
  if (addButton) {
    addButton.addEventListener("click", function () {
      var qty = qtyInput ? clampQty(qtyInput.value) : 1;
      Ampera.addToCart(product.id, qty);
      Ampera.toast(product.name + " added to your cart");
    });
  }

  var buyButton = document.getElementById("buy-now");
  if (buyButton) {
    buyButton.addEventListener("click", function () {
      var qty = qtyInput ? clampQty(qtyInput.value) : 1;
      Ampera.addToCart(product.id, qty);
      window.location.href = "cart.html";
    });
  }

  /* ---------- related products ---------- */
  var related = document.getElementById("related-grid");
  if (related) {
    var same = PRODUCTS.filter(function (item) {
      return item.category === product.category && item.id !== product.id;
    });
    var others = PRODUCTS.filter(function (item) {
      return item.category !== product.category && item.id !== product.id;
    });
    var picks = same.concat(others).slice(0, 3);
    related.innerHTML = picks.map(function (item) {
      return '<article class="product-card">' +
        '<a class="product-media" href="product.html?id=' + item.id + '">' +
          '<img src="' + item.image + '" alt="' + item.alt + '" width="800" height="800" loading="lazy">' +
        "</a>" +
        '<div class="product-body">' +
          '<p class="product-cat">' + Ampera.categoryName(item.category) + "</p>" +
          '<h3 class="product-title"><a href="product.html?id=' + item.id + '">' + item.name + "</a></h3>" +
          '<div class="product-foot"><p class="price">' + Ampera.money(item.price) + "</p>" +
          '<button class="btn btn--sm" type="button" data-add-to-cart="' + item.id + '">Add to cart</button>' +
          "</div>" +
        "</div></article>";
    }).join("");
  }
})();
