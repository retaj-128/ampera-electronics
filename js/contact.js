/* ==========================================================================
   Ampera Electronics - contact form
   ========================================================================== */

(function () {
  "use strict";

  var form = document.getElementById("contact-form");
  if (!form || !window.AmperaForms) return;

  var status = document.getElementById("form-status");

  AmperaForms.attach(form, function (formEl, values) {
    var name = document.getElementById("status-name");
    if (name) name.textContent = values.fullName.split(" ")[0] || "there";
    if (status) {
      status.classList.add("is-visible");
      status.setAttribute("role", "status");
      status.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    formEl.reset();
    document.querySelectorAll("#contact-form .field").forEach(function (field) {
      field.classList.remove("is-invalid");
    });
  });
})();
