/* ==========================================================================
   Ampera Electronics - form validation
   Small, readable validator used by the contact form and the checkout form.
   Errors appear under the field; the form only submits when every field passes.
   ========================================================================== */

(function () {
  "use strict";

  var EMAIL = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  var PHONE = /^[+()0-9][0-9\s()-]{6,}$/;

  function fieldOf(input) {
    return input.closest(".field");
  }

  function errorNode(input) {
    var field = fieldOf(input);
    return field ? field.querySelector(".error-msg") : null;
  }

  function messageFor(input) {
    var value = input.type === "checkbox" ? (input.checked ? "on" : "") : input.value.trim();
    var label = input.getAttribute("data-label") || "this field";
    var custom = input.getAttribute("data-error");

    if (input.hasAttribute("required") && !value) {
      if (input.type === "checkbox") return custom || "Please tick this box to continue.";
      if (input.tagName === "SELECT") return custom || "Please choose an option.";
      return custom || "Please enter your " + label + ".";
    }
    if (!value) return "";

    if (input.type === "email" && !EMAIL.test(value)) {
      return custom || "Enter a valid email address, like name@example.com.";
    }
    if (input.type === "tel" && !PHONE.test(value)) {
      return custom || "Enter a valid phone number, digits only with an optional +.";
    }
    var min = parseInt(input.getAttribute("data-min"), 10);
    if (min && value.length < min) {
      return custom || "Please use at least " + min + " characters.";
    }
    return "";
  }

  function showError(input, message) {
    var field = fieldOf(input);
    var node = errorNode(input);
    if (field) field.classList.toggle("is-invalid", Boolean(message));
    if (node) node.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function check(input) {
    var message = messageFor(input);
    showError(input, message);
    return message === "";
  }

  /* Wire a form: live feedback plus a blocking submit.
     onValid receives the form element and the collected values. */
  function attach(form, onValid) {
    if (!form) return;
    var inputs = Array.prototype.slice.call(
      form.querySelectorAll("input, select, textarea")
    );

    inputs.forEach(function (input) {
      input.addEventListener("blur", function () {
        if (input.value || input.type === "checkbox" || input.hasAttribute("required")) check(input);
      });
      input.addEventListener("input", function () {
        var field = fieldOf(input);
        if (field && field.classList.contains("is-invalid")) check(input);
      });
      input.addEventListener("change", function () {
        if (input.tagName === "SELECT" || input.type === "checkbox") check(input);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstInvalid = null;
      inputs.forEach(function (input) {
        var valid = check(input);
        if (!valid && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      var values = {};
      inputs.forEach(function (input) {
        if (!input.name) return;
        values[input.name] = input.type === "checkbox" ? input.checked : input.value.trim();
      });
      onValid(form, values);
    });
  }

  window.AmperaForms = { attach: attach, check: check };
})();
