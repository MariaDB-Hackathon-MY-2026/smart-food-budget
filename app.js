/* =========================================
   SMART FOOD BUDGET PLANNER - JAVASCRIPT
   Features:
   - Smooth scroll effect
   - Button effects
   - Form validation
   - Budget calculation
   - Meal generation
   - Emergency budget alert
   - Dynamic result display
   - Tutorial creation storage
========================================= */

/* =========================
   SCROLL EFFECT
========================= */
document.addEventListener("DOMContentLoaded", function () {
    const scrollButtons = document.querySelectorAll(".scroll-btn");

    scrollButtons.forEach(button => {
        button.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });
});


/* =========================
   BUTTON HOVER EFFECT
========================= */
document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".btn, button");

    buttons.forEach(button => {
        button.addEventListener("mouseover", function () {
            this.style.transform = "scale(1.05)";
        });

        button.addEventListener("mouseout", function () {
            this.style.transform = "scale(1)";
        });
    });
});


/* =========================
   MAIN MEAL PLANNER LOGIC
========================= */
function generateMealPlan() {

    const username = document.getElementById("username").value.trim();
    const budget = parseFloat(document.getElementById("budget").value);
    const spent = parseFloat(document.getElementById("spent").value);
    const daysLeft = parseInt(document.getElementById("daysLeft").value);
    const ingredientsInput = document.getElementById("ingredients").value.trim();

    /* ===== Validation ===== */
    if (!username || !ingredientsInput || isNaN(budget) || isNaN(spent) || isNaN(daysLeft)) {
        alert("Please complete all fields correctly.");
        return;
    }

    if (budget <= 0 || spent < 0 || daysLeft <= 0) {
        alert("Please enter valid positive values.");
        return;
    }

    if (spent > budget) {
        alert("Spent amount cannot exceed total budget.");
        return;
    }

    /* ===== Budget Calculation ===== */
    const remainingBudget = budget - spent;
    const dailyBudget = (remainingBudget / daysLeft).toFixed(2);

    /* ===== Ingredient Processing ===== */
    const ingredients = ingredientsInput
        .toLowerCase()
        .split(",")
        .map(item => item.trim());

    let mealSuggestions = [];
    let emergencyMeals = [];

    /* ===== Budget-Based Logic ===== */
    if (dailyBudget < 5) {
        mealSuggestions = [
            "Egg Fried Rice",
            "Boiled Eggs with Rice",
            "Budget Bread Sandwich"
        ];

        emergencyMeals = [
            "Instant Noodles",
            "Rice + Soy Sauce",
            "Egg + Rice Survival Meal"
        ];

        alert("Low budget detected! Emergency meal mode activated.");

    } else if (dailyBudget < 10) {
        mealSuggestions = [
            "Chicken Rice",
            "Vegetable Fried Rice",
            "Simple Omelette Meal"
        ];

        emergencyMeals = [
            "Budget Pasta",
            "Simple Fried Rice"
        ];

    } else {
        mealSuggestions = [
            "Grilled Chicken Meal",
            "Balanced Protein Bowl",
            "Vegetable Pasta",
            "Chicken Wrap"
        ];

        emergencyMeals = [
            "Standard Meal Backup"
        ];
    }

    /* ===== Ingredient-Based Smart Suggestions ===== */
    if (ingredients.includes("egg") && ingredients.includes("rice")) {
        mealSuggestions.push("Custom Egg Fried Rice");
    }

    if (ingredients.includes("bread")) {
        mealSuggestions.push("Bread Sandwich");
    }

    if (ingredients.includes("tomato") && ingredients.includes("egg")) {
        mealSuggestions.push("Tomato Egg Stir Fry");
    }

    if (ingredients.includes("pasta")) {
        mealSuggestions.push("Simple Pasta Meal");
    }

    if (ingredients.includes("chicken")) {
        mealSuggestions.push("Chicken Protein Meal");
    }

    if (ingredients.includes("vegetable")) {
        mealSuggestions.push("Healthy Vegetable Stir Fry");
    }

    /* ===== Remove duplicates ===== */
    mealSuggestions = [...new Set(mealSuggestions)];

    /* =========================
       DISPLAY RESULTS
    ========================= */
    const resultBox = document.getElementById("resultBox");

    if (resultBox) {
        resultBox.classList.remove("hidden");
    }

    document.getElementById("welcomeUser").innerText =
        `Hello, ${username}!`;

    document.getElementById("remainingBudget").innerText =
        `Remaining Budget: RM ${remainingBudget.toFixed(2)}`;

    document.getElementById("dailyBudget").innerText =
        `Recommended Daily Budget: RM ${dailyBudget}`;

    /* ===== Budget Status ===== */
    let budgetStatus = "";

    if (dailyBudget < 5) {
        budgetStatus = "Critical Low Budget";
    } else if (dailyBudget < 10) {
        budgetStatus = "Moderate Budget";
    } else {
        budgetStatus = "Healthy Budget";
    }

    document.getElementById("budgetStatus").innerText =
        `Budget Status: ${budgetStatus}`;

    /* ===== Meal Suggestions ===== */
    const mealList = document.getElementById("mealPlan");
    mealList.innerHTML = "";

    mealSuggestions.forEach(meal => {
        const li = document.createElement("li");
        li.textContent = meal;
        mealList.appendChild(li);
    });

    /* ===== Emergency Meals ===== */
    const emergencyList = document.getElementById("emergencyPlan");
    emergencyList.innerHTML = "";

    emergencyMeals.forEach(meal => {
        const li = document.createElement("li");
        li.textContent = meal;
        emergencyList.appendChild(li);
    });
}


/* =========================
   CREATE TUTORIAL PAGE LOGIC
========================= */
function saveTutorial() {

    const recipeName = document.getElementById("recipeName").value.trim();
    const ingredients = document.getElementById("ingredients").value.trim();
    const description = document.getElementById("description").value.trim();
    const videoLink = document.getElementById("videoLink").value.trim();

    /* ===== Validation ===== */
    if (!recipeName || !ingredients || !description) {
        alert("Please fill in all required fields.");
        return;
    }

    /* ===== Tutorial Object ===== */
    const tutorialData = {
        recipeName,
        ingredients,
        description,
        videoLink
    };

    /* ===== Save to LocalStorage ===== */
    let tutorials = JSON.parse(localStorage.getItem("tutorials")) || [];

    tutorials.push(tutorialData);

    localStorage.setItem("tutorials", JSON.stringify(tutorials));

    /* ===== Preview Display ===== */
    const previewCard = document.getElementById("previewCard");

    if (previewCard) {
        previewCard.classList.remove("hidden");
    }

    document.getElementById("previewName").innerText = recipeName;
    document.getElementById("previewIngredients").innerText = ingredients;
    document.getElementById("previewDescription").innerText = description;

    if (videoLink) {
        document.getElementById("previewLink").innerHTML =
            `<a href="${videoLink}" target="_blank">${videoLink}</a>`;
    } else {
        document.getElementById("previewLink").innerText =
            "No video link provided.";
    }

    alert("Tutorial submitted successfully!");

    /* ===== Reset Form ===== */
    document.getElementById("tutorialForm").reset();
}


/* =========================
   OPTIONAL: LOAD SAVED TUTORIALS
========================= */
function loadSavedTutorials() {

    const tutorials = JSON.parse(localStorage.getItem("tutorials")) || [];

    console.log("Saved Tutorials:", tutorials);

    // Future enhancement:
    // Can dynamically display user-created tutorials on tutorial page
}


/* =========================
   PAGE LOAD INIT
========================= */
document.addEventListener("DOMContentLoaded", function () {
    loadSavedTutorials();
});