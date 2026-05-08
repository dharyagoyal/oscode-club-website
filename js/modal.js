const modal = document.querySelector("#about-modal");
const aboutBtn = document.querySelector("#about-btn");
const heroAboutBtn = document.querySelector("#hero-about-btn");
const closeModal = document.querySelector(".close-modal");

aboutBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

heroAboutBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
