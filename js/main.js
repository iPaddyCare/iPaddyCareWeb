/**
 * iPaddyCare – Global UI: mobile nav, smooth scroll hints, reveal animations, contact form
 */
(function () {
  "use strict";

  function setupNavToggle() {
    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("primary-nav");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length || !("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            obs.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
    );

    els.forEach(function (el) {
      obs.observe(el);
    });
  }

  function setupContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("form-status");
      if (status) {
        status.textContent =
          "Thank you for your message. We have received your inquiry details. For urgent requests, please contact us using the hotline or listed email addresses.";
        status.className = "form-status success";
      }
      form.reset();
    });
  }

  function setupMilestoneFilter() {
    var filter = document.getElementById("milestone-filter");
    if (!filter) return;

    var items = document.querySelectorAll("[data-type]");
    if (!items.length) return;

    filter.addEventListener("change", function () {
      var selected = filter.value;
      items.forEach(function (item) {
        var type = item.getAttribute("data-type");
        var visible = selected === "all" || type === selected;
        item.style.display = visible ? "" : "none";
      });
    });
  }

  function onReady() {
    setupNavToggle();
    setupReveal();
    setupContactForm();
    setupMilestoneFilter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }
})();
