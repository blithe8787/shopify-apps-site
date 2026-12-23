// woozenlab Shopify apps landing — minimal progressive JS
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var year = document.querySelector("[data-year]");
    if (year) year.textContent = new Date().getFullYear();
  });
})();
