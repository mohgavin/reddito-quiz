/**
 * app.js — tiny bits of page chrome interactivity.
 * (The quiz lives entirely in quiz.js; this is only for the surrounding UI.)
 */
(function () {
  "use strict";

  // Join / Joined toggle on the community header.
  var joinBtn = document.getElementById("joinBtn");
  if (joinBtn) {
    var joined = true;
    joinBtn.addEventListener("click", function () {
      joined = !joined;
      joinBtn.textContent = joined ? "Joined" : "Join";
      joinBtn.classList.toggle("btn--joined", joined);
      joinBtn.classList.toggle("btn--outline", !joined);
    });
  }

  // Make bookmark / pinned buttons feel alive without linking anywhere.
  document.querySelectorAll(".bm, .pinned li").forEach(function (node) {
    node.addEventListener("click", function () {
      node.style.transition = "transform .08s ease";
      node.style.transform = "scale(0.98)";
      setTimeout(function () {
        node.style.transform = "";
      }, 90);
    });
  });
})();
