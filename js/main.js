/* ==========================================================================
   Ampera Electronics - shared behaviour
   Theme, mobile menu, cart storage, cart badge, toast messages.
   Every page loads this file before its own page script.
   ========================================================================== */

(function () {
  "use strict";

  var CART_KEY = "ampera-cart";
  var THEME_KEY = "ampera-theme";

  /* ---------- small helpers ---------- */
  function money(value) {
    return "EGP " + Number(value).toLocaleString("en-US");
  }

  function stars(rating) {
    var full = Math.round(rating);
    return "\u2605".repeat(full) + "\u2606".repeat(5 - full);
  }

  function categoryName(slug) {
    var found = CATEGORIES.filter(function (c) { return c.slug === slug; })[0];
    return found ? found.name : slug;
  }

  function findProduct(id) {
    return PRODUCTS.filter(function (p) { return p.id === id; })[0] || null;
  }

  /* ---------- cart storage ---------- */
  function readCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (item) {
        return item && typeof item.id === "string" && Number(item.qty) > 0;
      }).map(function (item) {
        return { id: item.id, qty: Math.max(1, Math.min(99, parseInt(item.qty, 10) || 1)) };
      });
    } catch (error) {
      return [];
    }
  }

  function saveCart(items) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (error) {
      /* storage can be blocked; the page still works for this visit */
    }
    updateCartBadge();
    document.dispatchEvent(new CustomEvent("cart:change", { detail: items }));
  }

  function cartCount() {
    return readCart().reduce(function (total, item) { return total + item.qty; }, 0);
  }

  function cartLines() {
    return readCart().map(function (item) {
      var product = findProduct(item.id);
      return product ? { product: product, qty: item.qty, line: product.price * item.qty } : null;
    }).filter(Boolean);
  }

  function cartSubtotal() {
    return cartLines().reduce(function (total, row) { return total + row.line; }, 0);
  }

  function addToCart(id, qty) {
    var amount = Math.max(1, parseInt(qty, 10) || 1);
    if (!findProduct(id)) return;
    var items = readCart();
    var existing = items.filter(function (item) { return item.id === id; })[0];
    if (existing) {
      existing.qty = Math.min(99, existing.qty + amount);
    } else {
      items.push({ id: id, qty: Math.min(99, amount) });
    }
    saveCart(items);
  }

  function setQty(id, qty) {
    var amount = Math.max(0, parseInt(qty, 10) || 0);
    var items = readCart().map(function (item) {
      if (item.id === id) item.qty = Math.min(99, amount);
      return item;
    }).filter(function (item) { return item.qty > 0; });
    saveCart(items);
  }

  function removeFromCart(id) {
    saveCart(readCart().filter(function (item) { return item.id !== id; }));
  }

  function clearCart() {
    saveCart([]);
  }

  /* ---------- cart badge ---------- */
  function updateCartBadge() {
    var count = cartCount();
    document.querySelectorAll(".cart-count").forEach(function (badge) {
      badge.textContent = String(count);
      badge.setAttribute("data-empty", count === 0 ? "true" : "false");
      badge.setAttribute("aria-label", count + " items in the cart");
    });
  }

  /* ---------- toast ---------- */
  var toastWrap = null;
  function toast(message) {
    if (!toastWrap) {
      toastWrap = document.createElement("div");
      toastWrap.className = "toast-wrap";
      toastWrap.setAttribute("role", "status");
      toastWrap.setAttribute("aria-live", "polite");
      document.body.appendChild(toastWrap);
    }
    var note = document.createElement("div");
    note.className = "toast";
    note.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' +
      '<span></span>';
    note.querySelector("span").textContent = message;
    toastWrap.appendChild(note);
    window.setTimeout(function () {
      if (note.parentNode) note.parentNode.removeChild(note);
    }, 2600);
  }

  /* ---------- theme ---------- */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (error) { /* ignore */ }
    document.querySelectorAll(".theme-toggle").forEach(function (button) {
      button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      button.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  /* ---------- mobile menu ---------- */
  function closeMenu() {
    var nav = document.getElementById("primary-nav");
    var toggle = document.querySelector(".nav-toggle");
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  /* ---------- start ---------- */
  setTheme(currentTheme());
  updateCartBadge();

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  document.querySelectorAll(".theme-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
      setTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  });

  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  /* ---------- accordion ---------- */
  document.querySelectorAll(".accordion-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var open = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", open ? "false" : "true");
      var item = trigger.closest(".accordion-item");
      if (item) item.classList.toggle("is-open", !open);
    });
  });

  /* any element with data-add-to-cart adds that product */
  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-add-to-cart]");
    if (!button) return;
    event.preventDefault();
    var id = button.getAttribute("data-add-to-cart");
    var qty = parseInt(button.getAttribute("data-qty"), 10) || 1;
    var product = findProduct(id);
    addToCart(id, qty);
    toast((product ? product.name : "Item") + " added to your cart");
  });

  window.Ampera = {
    money: money,
    stars: stars,
    categoryName: categoryName,
    findProduct: findProduct,
    readCart: readCart,
    saveCart: saveCart,
    cartCount: cartCount,
    cartLines: cartLines,
    cartSubtotal: cartSubtotal,
    addToCart: addToCart,
    setQty: setQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    updateCartBadge: updateCartBadge,
    toast: toast,
    setTheme: setTheme
  };
})();
