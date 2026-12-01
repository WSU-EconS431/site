// Add a clickable arrow to each top-level contents entry that has sub-entries.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("#TOC > ul > li").forEach(function (li) {
    var sub = li.querySelector(":scope > ul");
    var link = li.querySelector(":scope > a");
    if (!sub || !link) return;
    sub.classList.add("collapse");
    var caret = document.createElement("span");
    caret.className = "toc-caret";
    caret.setAttribute("role", "button");
    caret.setAttribute("aria-label", "Show or hide questions in this section");
    var sync = function () { caret.textContent = sub.classList.contains("show") ? "\u25BE" : "\u25B8"; };
    caret.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      sub.classList.toggle("show"); sync();
    });
    new MutationObserver(sync).observe(sub, { attributes: true, attributeFilter: ["class"] });
    link.parentNode.insertBefore(caret, link);
    sync();
  });
});
