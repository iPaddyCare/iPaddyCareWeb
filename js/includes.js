/**
 * Shared navigation and footer for all pages.
 * Injects HTML into #site-header and #site-footer.
 * Active link is set from document.body.dataset.page.
 */
(function () {
  "use strict";

  var pages = [
    { id: "home", href: "index.html", label: "Home" },
    { id: "domain", href: "domain.html", label: "Domain" },
    { id: "milestones", href: "milestones.html", label: "Milestones" },
    { id: "documents", href: "documents.html", label: "Documents" },
    { id: "presentations", href: "presentations.html", label: "Presentations" },
    { id: "about", href: "about.html", label: "About Us" },
    { id: "contact", href: "contact.html", label: "Contact" },
  ];

  function buildNav(currentId) {
    var links = pages
      .map(function (p) {
        var cls = p.id === currentId ? "active" : "";
        var classAttr = cls ? ' class="' + cls + '"' : "";
        return (
          "<li><a" +
          classAttr +
          ' href="' +
          p.href +
          '">' +
          p.label +
          "</a></li>"
        );
      })
      .join("");

    return (
      '<div class="nav-inner">' +
      '<a class="brand" href="index.html">' +
      '<img class="brand-logo" src="images/ipaddycare-icon.png" alt="iPaddyCare logo" width="36" height="36" />' +
      "<span>iPaddyCare</span>" +
      "</a>" +
      '<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="primary-nav" id="nav-toggle">' +
      "<span></span><span></span><span></span>" +
      '<span class="visually-hidden">Menu</span>' +
      "</button>" +
      '<ul class="nav-menu" id="primary-nav">' +
      links +
      "</ul>" +
      "</div>"
    );
  }

  var footerHtml =
    '<div class="footer-inner">' +
    '<div class="footer-meta">' +
    "<p><strong>iPaddyCare</strong> — AI-Integrated Smart Toolkit for Paddy Farming Optimization in Sri Lanka.</p>" +
    "<p>Final Year Research Project · Sri Lanka Institute of Information Technology (SLIIT)</p>" +
    "<p>&copy; " +
    new Date().getFullYear() +
    " iPaddyCare Research Team. All rights reserved.</p>" +
    "</div>" +
    '<nav class="footer-links" aria-label="Footer">' +
    '<a href="domain.html">Research</a>' +
    '<a href="documents.html">Documents</a>' +
    '<a href="https://ipaddycare.vercel.app/" target="_blank" rel="noopener noreferrer">Landing Page</a>' +
    '<a href="contact.html">Contact</a>' +
    "</nav>" +
    "</div>";

  function init() {
    var current = document.body.getAttribute("data-page") || "home";
    var header = document.getElementById("site-header");
    var footer = document.getElementById("site-footer");
    if (header) {
      header.className = "site-header";
      header.innerHTML = buildNav(current);
    }
    if (footer) {
      footer.className = "site-footer";
      footer.innerHTML = footerHtml;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
