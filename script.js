(function () {
  "use strict";

  var btnPrint = document.getElementById("btn-print");
  var btnCopyEmail = document.getElementById("btn-copy-email");
  var emailLink = document.getElementById("email-link");
  var copyLabel = document.getElementById("copy-label");
  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    if (toastTimer) {
      clearTimeout(toastTimer);
    }

    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2500);
  }

  if (btnPrint) {
    btnPrint.addEventListener("click", function () {
      window.print();
    });
  }

  if (btnCopyEmail && emailLink) {
    btnCopyEmail.addEventListener("click", function () {
      var email = emailLink.textContent.trim();

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          showToast("Đã sao chép email!");
          if (copyLabel) {
            copyLabel.textContent = "Đã sao chép!";
            setTimeout(function () {
              copyLabel.textContent = "Sao chép email";
            }, 2000);
          }
        }).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }

      function fallbackCopy() {
        var textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();

        try {
          document.execCommand("copy");
          showToast("Đã sao chép email!");
        } catch (err) {
          showToast("Không thể sao chép — vui lòng copy thủ công.");
        }

        document.body.removeChild(textarea);
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === "p") {
      event.preventDefault();
      window.print();
    }
  });
})();
