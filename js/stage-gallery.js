(function () {
  const photoLists = window.stageGalleryPhotos;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const interval = 2500;

  document.querySelectorAll(".network-diagram").forEach(function (figure) {
    const openButton = figure.querySelector(".network-schema-button");
    const dialog = figure.querySelector(".network-schema-dialog");
    const closeButton = figure.querySelector(".network-schema-close");

    if (!openButton || !dialog || !closeButton) {
      return;
    }

    openButton.addEventListener("click", function () {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        window.open(openButton.querySelector("img").src, "_blank", "noopener");
      }
    });

    closeButton.addEventListener("click", function () {
      dialog.close();
      openButton.focus();
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close();
        openButton.focus();
      }
    });
  });

  function makeButton(className, label, text) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.setAttribute("aria-label", label);
    button.textContent = text;
    return button;
  }

  document.querySelectorAll(".stage-gallery[data-gallery]").forEach(function (root) {
    const files = photoLists && photoLists[root.dataset.gallery];
    const folder = root.dataset.folder;
    const title = root.dataset.caption || "Stagefoto";

    if (!Array.isArray(files) || files.length === 0 || !folder) {
      root.textContent = "De fotogalerij kon niet worden geladen.";
      return;
    }

    const frame = document.createElement("div");
    frame.className = "gallery-frame";

    const photoButton = document.createElement("button");
    photoButton.type = "button";
    photoButton.className = "gallery-image-button";
    photoButton.setAttribute("aria-label", "Open de foto op groot formaat");

    const image = document.createElement("img");
    image.className = "gallery-image";
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    photoButton.appendChild(image);

    const previous = makeButton("gallery-arrow gallery-arrow-previous", "Vorige foto", "‹");
    const next = makeButton("gallery-arrow gallery-arrow-next", "Volgende foto", "›");
    frame.append(photoButton, previous, next);

    const meta = document.createElement("div");
    meta.className = "gallery-meta";

    const caption = document.createElement("p");
    caption.className = "gallery-caption";

    const actions = document.createElement("div");
    actions.className = "gallery-actions";

    const count = document.createElement("span");
    count.className = "gallery-count";
    count.setAttribute("aria-live", "off");

    const play = makeButton(
      "gallery-play",
      reducedMotion ? "Start de diavoorstelling" : "Pauzeer de diavoorstelling",
      reducedMotion ? "Afspelen" : "Pauzeren"
    );

    actions.append(count, play);
    meta.append(caption, actions);

    const dialog = document.createElement("dialog");
    dialog.className = "gallery-lightbox";
    dialog.setAttribute("aria-label", "Vergrote stagefoto");

    const close = makeButton("gallery-close", "Sluit de vergrote foto", "×");
    const largeImage = document.createElement("img");
    largeImage.className = "gallery-lightbox-image";
    largeImage.alt = "";
    const largeCaption = document.createElement("p");
    largeCaption.className = "gallery-caption";
    const largePrevious = makeButton("gallery-arrow gallery-arrow-previous", "Vorige foto", "‹");
    const largeNext = makeButton("gallery-arrow gallery-arrow-next", "Volgende foto", "›");
    dialog.append(close, largeImage, largeCaption, largePrevious, largeNext);

    root.replaceChildren(frame, meta, dialog);

    let currentIndex = 0;
    let paused = reducedMotion;
    let timer;
    let liveTimer;

    function scheduleNext() {
      window.clearTimeout(timer);
      if (paused || dialog.open || files.length < 2 || !image.complete || image.naturalWidth === 0) {
        return;
      }

      timer = window.setTimeout(function () {
        showPhoto(currentIndex + 1);
      }, interval);
    }

    function showPhoto(index, announce) {
      window.clearTimeout(timer);
      currentIndex = (index + files.length) % files.length;
      const source = folder + "/" + encodeURIComponent(files[currentIndex]);
      const description = title + " — foto " + (currentIndex + 1) + " van " + files.length;

      image.alt = description;
      image.src = source;
      caption.textContent = title;
      count.textContent = (currentIndex + 1) + " / " + files.length;

      if (dialog.open) {
        largeImage.alt = description;
        largeImage.src = source;
        largeCaption.textContent = (currentIndex + 1) + " / " + files.length + " · " + title;
      }

      if (announce) {
        count.setAttribute("aria-live", "polite");
        window.clearTimeout(liveTimer);
        liveTimer = window.setTimeout(function () {
          count.setAttribute("aria-live", "off");
        }, 1500);
      }
    }

    function movePhoto(direction) {
      showPhoto(currentIndex + direction, true);
    }

    image.addEventListener("load", scheduleNext);
    image.addEventListener("error", function () {
      window.clearTimeout(timer);
      caption.textContent = "Deze foto kon niet worden geladen.";
    });

    previous.addEventListener("click", function () {
      movePhoto(-1);
    });
    next.addEventListener("click", function () {
      movePhoto(1);
    });
    largePrevious.addEventListener("click", function () {
      movePhoto(-1);
    });
    largeNext.addEventListener("click", function () {
      movePhoto(1);
    });
    play.addEventListener("click", function () {
      paused = !paused;
      play.textContent = paused ? "Afspelen" : "Pauzeren";
      play.setAttribute(
        "aria-label",
        paused ? "Start de diavoorstelling" : "Pauzeer de diavoorstelling"
      );
      scheduleNext();
    });
    photoButton.addEventListener("click", function () {
      if (typeof dialog.showModal === "function") {
        window.clearTimeout(timer);
        largeImage.src = image.src;
        largeImage.alt = image.alt;
        largeCaption.textContent = count.textContent + " · " + title;
        dialog.showModal();
      } else {
        window.open(image.src, "_blank", "noopener");
      }
    });
    close.addEventListener("click", function () {
      dialog.close();
    });
    dialog.addEventListener("close", scheduleNext);
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });
    root.addEventListener("keydown", function (event) {
      if (!dialog.open && event.key === "ArrowLeft") {
        movePhoto(-1);
      } else if (!dialog.open && event.key === "ArrowRight") {
        movePhoto(1);
      }
    });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        movePhoto(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        movePhoto(1);
      }
    });

    showPhoto(0);
  });
})();
