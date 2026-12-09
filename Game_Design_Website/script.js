// Raymond Alvarado - December 9, 2026
// Navigation code from the class demo.
const buttons = document.querySelectorAll("nav button");
const pages = document.querySelectorAll(".page");
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const targetPage = button.dataset.page;
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    pages.forEach(page => {
      page.classList.toggle("active", page.id === targetPage);
    });
  });
});
