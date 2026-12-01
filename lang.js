// English or Ukrainian: the visitor's last choice, else the browser's language.
// Both languages are in every page, so with scripts off both stay visible.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = saved || ((navigator.language || "").toLowerCase().indexOf("uk") === 0 ? "uk" : "en");

  function apply(next) {
    lang = next;
    root.setAttribute("data-lang", next);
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
