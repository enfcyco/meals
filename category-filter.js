const filterButtons = document.querySelectorAll(".category-filter");
const categorySections = document.querySelectorAll("[data-category-section]");
const recipeCount = document.querySelector(".recipe-count");
const categoryLabels = {
  appetizers: "appetizer",
  "main-course": "main course",
  desserts: "dessert",
  drinks: "drink",
};

function showCategory(category) {
  let visibleRecipes = 0;

  categorySections.forEach((section) => {
    const isVisible = category === "all" || section.dataset.categorySection === category;
    section.hidden = !isVisible;

    if (isVisible) {
      visibleRecipes += section.querySelectorAll(".recipe-card").length;
    }
  });

  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  });

  const categoryName = categoryLabels[category];
  recipeCount.textContent = category === "all"
    ? `Showing ${visibleRecipes} recipes`
    : `Showing ${visibleRecipes} ${categoryName} recipes`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => showCategory(button.dataset.filter));
});

showCategory("all");
