(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Pre-select urgency from ?urgency=
  var params = new URLSearchParams(window.location.search);
  var urgency = params.get("urgency");
  if (urgency) {
    var input = document.querySelector('input[name="urgency"][value="' + urgency + '"]');
    if (input) {
      input.checked = true;
      var form = document.getElementById("service-form");
      if (form) form.scrollIntoView({ block: "start" });
    }
  }

  var form = document.getElementById("service-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("form-msg");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var name = (form.querySelector("#name") || {}).value || "";
      var urg = form.querySelector('input[name="urgency"]:checked');
      var urgLabel = urg && urg.parentElement ? urg.parentElement.textContent.trim().split("\n")[0].trim() : "your selected timing";
      if (msg) {
        msg.classList.add("is-visible");
        msg.setAttribute("role", "status");
        msg.innerHTML =
          "<strong>Thank you" + (name ? ", " + name.replace(/[<>&]/g, "") : "") +
          " — this is a sample confirmation.</strong><br>The form isn’t connected, so nothing was sent. On a live site, this " +
          (urg && urg.value === "emergency" ? "emergency request" : "service request") +
          " would go to the Farrowline desk. You asked for: " +
          urgLabel.replace(/[<>&]/g, "") + ".";
      }
      form.reset();
      if (urg) {
        // reset() clears radios; leave message visible
      }
    });
  }
})();
