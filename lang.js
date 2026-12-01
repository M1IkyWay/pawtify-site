// English by default, like the App Store listing. The switch in the top-right corner
// (EN, UA, DE, FR, IT, ES) changes the language and the choice is remembered. With scripts off the page stays in English.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var known = ["en", "uk", "de", "fr", "it", "es"];
  var lang = known.indexOf(saved) >= 0 ? saved : "en";

  function apply(next) {
    lang = next;
    root.setAttribute("data-lang", next);
    root.setAttribute("lang", next);
    document.querySelectorAll(".lang button").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === next));
    });
  }

  apply(lang);
  document.addEventListener("DOMContentLoaded", function () {
    apply(lang);
    document.querySelectorAll(".lang button").forEach(function (button) {
      button.addEventListener("click", function () {
        try { localStorage.setItem("lang", button.dataset.lang); } catch (e) {}
        apply(button.dataset.lang);
      });
    });
  });
})();
