/* ==========================================================================
   Ampera Electronics - cart page
   Reads the saved cart from localStorage, keeps totals up to date and
   validates the delivery form before the order is placed.
   ========================================================================== */

(function () {
  "use strict";

  var list = document.getElementById("cart-list");
  if (!list || !window.Ampera) return;

  var content = document.getElementById("cart-content");
  var empty = document.getElementById("cart-empty");
  var subtotalEl = document.getElementById("sum-subtotal");
  var shippingEl = document.getElementById("sum-shipping");
  var totalEl = document.getElementById("sum-total");
  var itemCountEl = document.getElementById("sum-items");
  var checkoutWrap = document.getElementById("checkout-wrap");
  var checkoutForm = document.getElementById("checkout-form");
  var orderSuccess = document.getElementById("order-success");
  var FREE_SHIPPING = 5000;
  var SHIPPING_FEE = 150;

  function rowHTML(row) {
    return (
      '<li class="cart-item">' +
        '<a href="product.html?id=' + row.product.id + '">' +
          '<img src="' + row.product.image + '" alt="' + row.product.alt +
          '" width="92" height="92" loading="lazy">' +
        "</a>" +
        '<div class="cart-item-main">' +
          '<h3><a href="product.html?id=' + row.product.id + '">' + row.product.name + "</a></h3>" +
          "<p>" + Ampera.categoryName(row.product.category) + " &middot; " +
            Ampera.money(row.product.price) + " each</p>" +
          '<div class="qty" role="group" aria-label="Quantity for ' + row.product.name + '">' +
            '<button type="button" data-cart-step="-1" data-id="' + row.product.id +
              '" aria-label="Decrease quantity">&minus;</button>' +
            '<input type="text" inputmode="numeric" value="' + row.qty +
              '" data-cart-qty="' + row.product.id + '" aria-label="Quantity">' +
            '<button type="button" data-cart-step="1" data-id="' + row.product.id +
              '" aria-label="Increase quantity">+</button>' +
          "</div>" +
        "</div>" +
        '<div class="cart-item-actions">' +
          '<span class="cart-item-total">' + Ampera.money(row.line) + "</span>" +
          '<button type="button" class="remove-btn" data-cart-remove="' + row.product.id +
            '">Remove</button>' +
        "</div>" +
      "</li>"
    );
  }

  function render() {
    var rows = Ampera.cartLines();
    var subtotal = rows.reduce(function (sum, row) { return sum + row.line; }, 0);
    var shipping = rows.length === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FEE;
    var count = rows.reduce(function (sum, row) { return sum + row.qty; }, 0);

    list.innerHTML = rows.map(rowHTML).join("");

    if (content) content.hidden = rows.length === 0;
    if (empty) empty.hidden = rows.length > 0;

    if (subtotalEl) subtotalEl.textContent = Ampera.money(subtotal);
    if (shippingEl) shippingEl.textContent = shipping === 0 ? "Free" : Ampera.money(shipping);
    if (totalEl) totalEl.textContent = Ampera.money(subtotal + shipping);
    if (itemCountEl) itemCountEl.textContent = count + (count === 1 ? " item" : " items");

    if (rows.length === 0 && checkoutWrap) checkoutWrap.hidden = true;
  }

  /* ---------- cart actions ---------- */
  list.addEventListener("click", function (event) {
    var step = event.target.closest("[data-cart-step]");
    if (step) {
      var id = step.getAttribute("data-id");
      var current = Ampera.readCart().filter(function (item) { return item.id === id; })[0];
      if (current) {
        Ampera.setQty(id, current.qty + parseInt(step.getAttribute("data-cart-step"), 10));
      }
      return;
    }
    var remove = event.target.closest("[data-cart-remove]");
    if (remove) {
      var product = Ampera.findProduct(remove.getAttribute("data-cart-remove"));
      Ampera.removeFromCart(remove.getAttribute("data-cart-remove"));
      Ampera.toast((product ? product.name : "Item") + " removed from your cart");
    }
  });

  list.addEventListener("change", function (event) {
    var input = event.target.closest("[data-cart-qty]");
    if (!input) return;
    var value = parseInt(input.value, 10);
    if (isNaN(value) || value < 1) value = 1;
    Ampera.setQty(input.getAttribute("data-cart-qty"), value);
  });

  document.querySelectorAll("[data-clear-cart]").forEach(function (button) {
    button.addEventListener("click", function () {
      Ampera.clearCart();
      Ampera.toast("Cart cleared");
    });
  });

  document.addEventListener("cart:change", render);

  /* ---------- checkout ---------- */
  var startCheckout = document.querySelector("[data-start-checkout]");
  if (startCheckout && checkoutWrap) {
    startCheckout.addEventListener("click", function () {
      checkoutWrap.hidden = false;
      checkoutWrap.scrollIntoView({ behavior: "smooth", block: "start" });
      var first = checkoutForm ? checkoutForm.querySelector("input") : null;
      if (first) window.setTimeout(function () { first.focus(); }, 320);
    });
  }

  if (checkoutForm && window.AmperaForms) {
    AmperaForms.attach(checkoutForm, function (form, values) {
      var rows = Ampera.cartLines();
      var subtotal = rows.reduce(function (sum, row) { return sum + row.line; }, 0);
      var shipping = subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FEE;
      var total = subtotal + shipping;
      var order = "AMP-" + String(Math.floor(100000 + Math.random() * 899999));

      var target = document.getElementById("order-number");
      var summary = document.getElementById("order-summary");
      if (target) target.textContent = order;
      if (summary) {
        summary.textContent = "Order total " + Ampera.money(total) + ", delivering to " +
          values.fullName + " in " + values.city + ".";
      }

      Ampera.clearCart();
      var emptyBlock = document.getElementById("cart-empty");
      if (emptyBlock) emptyBlock.hidden = true;
      form.reset();
      checkoutWrap.hidden = true;
      if (orderSuccess) {
        orderSuccess.hidden = false;
        orderSuccess.scrollIntoView({ behavior: "smooth", block: "center" });
        var heading = orderSuccess.querySelector("h2");
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus();
        }
      }
    });
  }

  render();
})();
