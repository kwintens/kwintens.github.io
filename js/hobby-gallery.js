(function () {
  const buttons = document.querySelectorAll(".hobby-image-button");
  const dialog = document.querySelector(".hobby-image-dialog");
  const largeImage = dialog && dialog.querySelector(".hobby-image-large");
  const closeButton = dialog && dialog.querySelector(".hobby-image-close");

  if (!buttons.length || !dialog || !largeImage || !closeButton) {
    return;
  }

  let lastTrigger;

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const image = button.querySelector("img");
      if (!image) {
        return;
      }

      if (typeof dialog.showModal === "function") {
        lastTrigger = button;
        largeImage.src = image.src;
        largeImage.alt = image.alt;
        dialog.showModal();
      } else {
        window.open(image.src, "_blank", "noopener");
      }
    });
  });

  closeButton.addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener("close", function () {
    if (lastTrigger) {
      lastTrigger.focus();
    }
  });
})();
