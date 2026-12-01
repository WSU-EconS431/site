// Lab and problem-set buttons (data-repo-path) open the student's own repo folder.
// The first click asks for a GitHub username in a small dialog. It is remembered for this
// browser tab only (sessionStorage), never across sessions: lab computers are shared, so
// nothing persists after the tab closes.
document.addEventListener("DOMContentLoaded", function () {
  var KEY = "econs431-github-username";
  var buttons = document.querySelectorAll("a[data-repo-path]");
  if (!buttons.length || typeof HTMLDialogElement === "undefined") return;
  function get() { try { return sessionStorage.getItem(KEY) || ""; } catch (e) { return ""; } }
  function put(v) { try { sessionStorage.setItem(KEY, v); } catch (e) {} }
  function urlFor(a, user) {
    return "https://github.com/WSU-EconS431/2027sp-" + user + "/tree/main/" + a.dataset.repoPath;
  }

  var dlg = document.createElement("dialog");
  dlg.className = "repo-dialog";
  dlg.innerHTML =
    '<form method="dialog">' +
    '<p><strong>What is your GitHub username?</strong></p>' +
    '<p class="repo-dialog-note">Your repo is private and named <code>2027sp-&lt;username&gt;</code>. ' +
    'This is remembered only while this tab is open.</p>' +
    '<p><input type="text" id="repo-dialog-user" autocomplete="off" size="24" aria-label="GitHub username"></p>' +
    '<p id="repo-dialog-err" class="repo-dialog-err"></p>' +
    '<p><button type="submit" value="ok" class="btn btn-primary">Open my repo</button> ' +
    '<button type="submit" value="cancel" class="btn btn-outline-secondary" formnovalidate>Cancel</button></p>' +
    '</form>';
  document.body.appendChild(dlg);
  var input = dlg.querySelector("#repo-dialog-user");
  var err = dlg.querySelector("#repo-dialog-err");
  var pending = null;

  dlg.addEventListener("close", function () {
    if (dlg.returnValue !== "ok" || !pending) { pending = null; return; }
    var v = input.value.trim().replace(/^@/, "");
    var a = pending; pending = null;
    put(v);
    window.open(urlFor(a, v), "_blank", "noopener");
  });
  dlg.querySelector("form").addEventListener("submit", function (e) {
    var ok = e.submitter && e.submitter.value === "ok";
    if (!ok) return;
    var v = input.value.trim().replace(/^@/, "");
    if (!/^[A-Za-z0-9-]+$/.test(v)) {
      e.preventDefault();
      err.textContent = "Usernames use letters, numbers, and hyphens only.";
    }
  });

  buttons.forEach(function (a) {
    a.addEventListener("click", function (e) {
      var user = get();
      if (user) { a.setAttribute("href", urlFor(a, user)); return; }
      e.preventDefault();
      pending = a; err.textContent = ""; input.value = "";
      dlg.showModal(); input.focus();
    });
  });
});
