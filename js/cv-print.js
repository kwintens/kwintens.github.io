(function () {
  const printButton = document.querySelector(".resume-print");

  if (!printButton) {
    return;
  }

  printButton.addEventListener("click", function () {
    window.print();
  });
})();
