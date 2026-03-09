// ------------------------------
// ORIGINAL DATA (DO NOT MUTATE)
// ------------------------------
const recipes = [
  { name: "Spaghetti", difficulty: "EASY", time: 20 },
  { name: "Beef Wellington", difficulty: "HARD", time: 120 },
  { name: "Chicken Curry", difficulty: "MEDIUM", time: 45 },
  { name: "Grilled Cheese", difficulty: "EASY", time: 10 },
  { name: "Lasagna", difficulty: "MEDIUM", time: 60 },
  { name: "Omelette", difficulty: "EASY", time: 8 },
  { name: "Ramen", difficulty: "HARD", time: 90 }
];

// ------------------------------
// STATE
// ------------------------------
let currentFilter = "ALL";
let currentSort = null;

// ------------------------------
// PURE FILTER FUNCTION
// ------------------------------
const filterRecipes = (recipeList, filterType) => {
  if (filterType === "ALL") return recipeList;

  if (filterType === "QUICK") {
    return recipeList.filter(recipe => recipe.time < 30);
  }

  return recipeList.filter(recipe => recipe.difficulty === filterType);
};

// ------------------------------
// PURE SORT FUNCTION
// ------------------------------
const sortRecipes = (recipeList, sortType) => {
  const sorted = [...recipeList]; // copy to avoid mutation

  if (sortType === "NAME") {
    return sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortType === "TIME") {
    return sorted.sort((a, b) => a.time - b.time);
  }

  return sorted;
};

// ------------------------------
// CENTRAL UPDATE FUNCTION
// ------------------------------
const updateDisplay = () => {
  const filtered = filterRecipes(recipes, currentFilter);
  const sorted = sortRecipes(filtered, currentSort);
  renderRecipes(sorted);
};

// ------------------------------
// RENDER FUNCTION
// ------------------------------
const renderRecipes = (recipeList) => {
  const container = document.getElementById("recipe-list");
  container.innerHTML = "";

  recipeList.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <h3>${recipe.name}</h3>
      <p>Difficulty: ${recipe.difficulty}</p>
      <p>Time: ${recipe.time} minutes</p>
    `;

    container.appendChild(card);
  });
};

// ------------------------------
// BUTTON HANDLERS
// ------------------------------
const setFilter = (filterType) => {
  currentFilter = filterType;
  updateDisplay();
};

const setSort = (sortType) => {
  currentSort = sortType;
  updateDisplay();
};

// Initial render
updateDisplay();
