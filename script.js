// XycoreStudios - X-Core-Launcher
// Starts the APK download from the download buttons and shows the install reminder.
(function () {
  var APK_NAME = "x-core-launcher.apk";
  var RESET_MS = 9000;

  function wireDownloadButton(id, statusId, idleLabel) {
    var button = document.getElementById(id);
    var status = document.getElementById(statusId);
    if (!button) return;

    var label = button.querySelector(".btn-label");
    var timer = null;

    button.addEventListener("click", function () {
      // The anchor's download attribute handles the file itself.
      // Here we only reflect that the download has started and remind how to install.
      if (label) label.textContent = "Download started";
      button.classList.add("is-downloading");
      if (status) {
        status.textContent =
          "Downloading " + APK_NAME +
          " (v1.5) from GitHub Releases. When it finishes, open it from Downloads and tap Install.";
      }

      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        button.classList.remove("is-downloading");
        if (label) label.textContent = idleLabel;
        if (status) {
          status.textContent =
            "Not installed yet? Open " + APK_NAME + " from your Downloads folder.";
        }
      }, RESET_MS);
    });
  }

  wireDownloadButton("downloadBtn", "downloadStatus", "Download again");
  wireDownloadButton("downloadBtnLarge", "downloadStatusLarge", "Download again");
})();
