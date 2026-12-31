/*
  Măsurare arbori (Tree Measure, Android) — script comun: comutatoarele RO / EN și temă deschisă / închisă.

  Se încarcă în <head>, fără `defer`: limba trebuie hotărâtă înainte de prima randare, altfel pagina
  clipește în limba greșită. Prioritate: ?lang= din adresă → alegerea salvată → limba browserului
  (româna dacă e prima preferată, altfel engleza). Fără JavaScript rămâne româna.
*/
(function () {
  "use strict";

  var KEY = "ma-lang";
  var root = document.documentElement;

  function valid(l) { return l === "ro" || l === "en"; }

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function remember(l) {
    try { localStorage.setItem(KEY, l); } catch (e) { /* fereastră privată */ }
  }

  function initialLang() {
    var q = null;
    try { q = new URLSearchParams(location.search).get("lang"); } catch (e) { /* browser vechi */ }
    if (valid(q)) return q;
    var s = stored();
    if (valid(s)) return s;
    var first = (navigator.languages && navigator.languages[0]) || navigator.language || "ro";
    return first.toLowerCase().indexOf("en") === 0 ? "en" : "ro";
  }

  function sync() {
    var l = root.lang;
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === l));
    });
    var title = root.getAttribute("data-title-" + l);
    if (title) document.title = title;
    var desc = root.getAttribute("data-desc-" + l);
    var meta = document.querySelector('meta[name="description"]');
    if (desc && meta) meta.setAttribute("content", desc);
  }

  root.lang = initialLang();

  // Tema: cea aleasă cu tasta ☀; fără alegere, cea a telefonului (site.css).
  var THEME = "ma-theme";
  function theme(t) {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem(THEME, t); } catch (e) { /* fereastră privată */ }
  }
  try { var t0 = localStorage.getItem(THEME); if (t0 === "light" || t0 === "dark") root.setAttribute("data-theme", t0); } catch (e) { /* fereastră privată */ }

  document.addEventListener("DOMContentLoaded", function () {
    sync();
    document.querySelectorAll("[data-toggle-theme]").forEach(function (b) {
      b.addEventListener("click", function () {
        var now = root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
        theme(now === "light" ? "dark" : "light");
      });
    });
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        var l = b.getAttribute("data-set-lang");
        if (!valid(l)) return;
        root.lang = l;
        remember(l);
        sync();
      });
    });
  });
})();
