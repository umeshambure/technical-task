const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {
  const content = box.querySelector(".box-content");

  box.addEventListener("click", function (e) {
    // Prevent click on buttons from toggling box
    if (e.target.tagName === "BUTTON") return;

    box.classList.toggle("expanded");
  });

  const colorButtons = box.querySelectorAll(".color-btn");
  const sizeButtons = box.querySelectorAll(".size-btn");

  colorButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      box.style.backgroundColor = btn.getAttribute("data-color");
    });
  });

  sizeButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      box.classList.remove("small", "medium", "large");
      box.classList.add(btn.getAttribute("data-size"));
    });
  });
});
