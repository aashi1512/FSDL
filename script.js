function showRecipe(id) {
    let recipes = document.querySelectorAll(".recipe");

    recipes.forEach(recipe => {
        if (recipe.id === id) {
            recipe.style.display =
                recipe.style.display === "block" ? "none" : "block";
        } else {
            recipe.style.display = "none";
        }
    });
}
