(function () {
  const carousel = document.querySelector(".skills-carousel");
  const primaryGroup = document.querySelector("#skills-primary");
  const track = carousel && carousel.querySelector(".skills-track");
  const pauseButton = document.querySelector(".skills-pause");
  const dialog = document.querySelector(".skill-dialog");
  const title = dialog && dialog.querySelector("#skill-dialog-title");
  const description = dialog && dialog.querySelector(".skill-dialog-description");
  const image = dialog && dialog.querySelector(".skill-dialog-image");
  const closeButton = dialog && dialog.querySelector(".skill-dialog-close");

  if (carousel && primaryGroup && track) {
    const duplicateGroup = primaryGroup.cloneNode(true);
    duplicateGroup.removeAttribute("id");
    duplicateGroup.setAttribute("aria-hidden", "true");
    duplicateGroup.querySelectorAll("button").forEach(function (button) {
      button.tabIndex = -1;
    });
    track.appendChild(duplicateGroup);
    carousel.classList.add("is-ready");
  }

  if (carousel && pauseButton) {
    pauseButton.addEventListener("click", function () {
      const paused = carousel.classList.toggle("is-paused");
      pauseButton.setAttribute("aria-pressed", String(paused));
      pauseButton.textContent = paused ? "Animatie hervatten" : "Animatie pauzeren";
    });
  }

  if (!dialog || !title || !description || !image || !closeButton) {
    return;
  }

  let lastTrigger;
  let lastScrollPosition = 0;

  document.querySelectorAll("#skills-primary .skill-button").forEach(function (button) {
    button.addEventListener("click", function () {
      const logo = button.querySelector("img");
      if (!logo) {
        return;
      }

      lastTrigger = button;
      lastScrollPosition = window.scrollY;
      title.textContent = button.dataset.skill;
      description.textContent = button.dataset.description;
      image.src = logo.src;
      image.alt = button.dataset.skill + " logo";

      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    });
  });

  closeButton.addEventListener("click", function () {
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      if (lastTrigger) {
        lastTrigger.focus({ preventScroll: true });
      }
      window.scrollTo({ top: lastScrollPosition, behavior: "instant" });
    }
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
        if (lastTrigger) {
          lastTrigger.focus({ preventScroll: true });
        }
        window.scrollTo({ top: lastScrollPosition, behavior: "instant" });
      }
    }
  });

  dialog.addEventListener("close", function () {
    if (lastTrigger) {
      lastTrigger.focus({ preventScroll: true });
    }
    window.requestAnimationFrame(function () {
      window.scrollTo({ top: lastScrollPosition, behavior: "instant" });
    });
  });
})();
