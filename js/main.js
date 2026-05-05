/**
 * iPaddyCare – Global UI: mobile nav, smooth scroll hints, reveal animations, contact form
 */
(function () {
  "use strict";

  var EMAILJS_PUBLIC_KEY = "pOcncUx-bEVQpifAl";
  var EMAILJS_TEMPLATE_ID = "template_mknc4bs";
  var EMAILJS_SERVICE_ID = "service_82m2txf";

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

    var status = document.getElementById("form-status");

    if (window.emailjs) {
      window.emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY,
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!window.emailjs) {
        if (status) {
          status.textContent = "EmailJS library is not loaded. Please refresh and try again.";
          status.className = "form-status success";
        }
        return;
      }

      if (status) {
        status.textContent = "Submitting your message...";
        status.className = "form-status success";
      }

      window.emailjs
        .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
        .then(function () {
          if (status) {
            status.textContent = "Message sent successfully. Thank you for contacting iPaddyCare.";
            status.className = "form-status success";
          }
          form.reset();
        })
        .catch(function (error) {
          console.error("EmailJS error:", error);
          if (status) {
            status.textContent =
              "Unable to send message. " +
              (error && error.text ? error.text : "Please check EmailJS template fields and try again.");
            status.className = "form-status success";
          }
        });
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
