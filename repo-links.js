// Point repo-based buttons (data-repo-path) at the student's own repo once they
// save their GitHub username. The username stays in this browser only.
document.addEventListener("DOMContentLoaded", function () {
  var KEY = "econs431-github-username";
  var input = document.getElementById("repo-user");
  var save = document.getElementById("repo-user-save");
  var msg = document.getElementById("repo-user-msg");
  if (!input || !save) return;
  function get() { try { return localStorage.getItem(KEY) || ""; } catch (e) { return ""; } }
  function put(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function apply(user) {
    document.querySelectorAll("a[data-repo-path]").forEach(function (a) {
      if (!a.dataset.fallback) a.dataset.fallback = a.getAttribute("href");
      a.setAttribute("href", user
        ? "https://github.com/WSU-EconS431/2027sp-" + user + "/tree/main/" + a.dataset.repoPath
        : a.dataset.fallback);
    });
    msg.textContent = user ? "Saved. The problem-set button now opens your repo." : "";
  }
  var saved = get();
  input.value = saved;
  apply(saved);
  function commit() {
    var v = input.value.trim().replace(/^@/, "");
    if (v && !/^[A-Za-z0-9-]+$/.test(v)) { msg.textContent = "Usernames use letters, numbers, and hyphens only."; return; }
    put(v); apply(v);
  }
  save.addEventListener("click", commit);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") commit(); });
});
