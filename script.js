const filterButtons = document.querySelectorAll("[data-filter]");
const menuCards = document.querySelectorAll(".menu-card");
const themeToggle = document.querySelector("#theme-toggle");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    menuCards.forEach((card) => {
      card.hidden = selectedCategory !== "all" && card.dataset.category !== selectedCategory;
    });
  });
});

themeToggle.addEventListener("click", () => {
  const isNight = document.body.classList.toggle("is-night");
  themeToggle.setAttribute("aria-label", isNight ? "Ativar modo claro" : "Ativar modo noturno");
  themeToggle.setAttribute("aria-pressed", String(isNight));
});
