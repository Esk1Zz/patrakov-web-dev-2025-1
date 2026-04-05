/* eslint-disable no-use-before-define */
/* eslint-disable max-len */
let dishes = [];

async function loadDishes() {
    try {
        let response = await fetch("https://edu.std-900.ist.mospolytech.ru/labs/api/dishes");

        if (!response.ok) {
            throw new Error("Ошибка загрузки данных: " + response.status);
        }

        dishes = await response.json();

        console.log("Блюда успешно загружены:", dishes);
    } catch (error) {
        console.error("Ошибка при загрузке блюд:", error);
        dishes = [];
    }
}

function loadOrderFromLocalStorage() {
    let orderDataStr = localStorage.getItem("order");
    if (!orderDataStr) {
        return null;
    }
    try {
        return JSON.parse(orderDataStr);
    } catch (e) {
        return null;
    }
}

function clearOrderFromLocalStorage() {
    localStorage.removeItem("order");
}

document.addEventListener("DOMContentLoaded", async function () {
    await loadDishes();

    let container = document.querySelector("main .container");
    container.innerHTML = "";

    let combosSection = document.createElement("section");
    combosSection.className = "combos";

    let combosTitle = document.createElement("h2");
    combosTitle.textContent = "Доступные варианты ланчей";
    combosSection.appendChild(combosTitle);

    let combosGrid = document.createElement("div");
    combosGrid.className = "combos-grid";

    function createCombo(title, items) {
        let combo = document.createElement("div");
        combo.className = "lunch-combo";

        let comboTitle = document.createElement("h3");
        comboTitle.textContent = title;
        combo.appendChild(comboTitle);

        let dishesWrapper = document.createElement("div");
        dishesWrapper.className = "combo-dishes";

        for (let i = 0; i < items.length; i++) {
            let dishBlock = document.createElement("div");
            dishBlock.className = "combo-dish";

            let img = document.createElement("img");
            img.src = items[i].image;
            img.alt = items[i].label;
            dishBlock.appendChild(img);

            let caption = document.createElement("p");
            caption.className = "combo-caption";
            caption.textContent = items[i].label;
            dishBlock.appendChild(caption);

            dishesWrapper.appendChild(dishBlock);
        }

        combo.appendChild(dishesWrapper);
        return combo;
    }

    let combo1 = createCombo("Ланч 1: суп + главное блюдо + салат + напиток", [
        {
            label: "Суп",
            image: "images/icons/soup.png",
        },
        {
            label: "Главное блюдо",
            image: "images/icons/main.png",
        },
        {
            label: "Салат",
            image: "images/icons/salad.png",
        },
        {
            label: "Напиток",
            image: "images/icons/drink.png",
        },
    ]);

    let combo2 = createCombo("Ланч 2: суп + главное блюдо + напиток", [
        {
            label: "Суп",
            image: "images/icons/soup.png",
        },
        {
            label: "Главное блюдо",
            image: "images/icons/main.png",
        },
        {
            label: "Напиток",
            image: "images/icons/drink.png",
        },
    ]);

    let combo3 = createCombo("Ланч 3: суп + салат + напиток", [
        {
            label: "Суп",
            image: "images/icons/soup.png",
        },
        {
            label: "Салат",
            image: "images/icons/salad.png",
        },
        {
            label: "Напиток",
            image: "images/icons/drink.png",
        },
    ]);

    let combo4 = createCombo("Ланч 4: главное блюдо + салат + напиток", [
        {
            label: "Главное блюдо",
            image: "images/icons/main.png",
        },
        {
            label: "Салат",
            image: "images/icons/salad.png",
        },
        {
            label: "Напиток",
            image: "images/icons/drink.png",
        },
    ]);

    let combo5 = createCombo("Ланч 5: главное блюдо + напиток", [
        {
            label: "Главное блюдо",
            image: "images/icons/main.png",
        },
        {
            label: "Напиток",
            image: "images/icons/drink.png",
        },
    ]);

    combosGrid.appendChild(combo1);
    combosGrid.appendChild(combo2);
    combosGrid.appendChild(combo3);
    combosGrid.appendChild(combo4);
    combosGrid.appendChild(combo5);

    combosSection.appendChild(combosGrid);
    container.appendChild(combosSection);

    let categoryFilters = {
        soup: [
            { text: "рыбный", kind: "fish" },
            { text: "мясной", kind: "meat" },
            { text: "вегетарианский", kind: "veg" },
        ],
        main: [
            { text: "рыбное", kind: "fish" },
            { text: "мясное", kind: "meat" },
            { text: "вегетарианское", kind: "veg" },
        ],
        drink: [
            { text: "холодный", kind: "cold" },
            { text: "горячий", kind: "hot" },
        ],
        salad: [
            { text: "рыбный", kind: "fish" },
            { text: "мясной", kind: "meat" },
            { text: "вегетарианский", kind: "veg" },
        ],
        dessert: [
            { text: "маленькая порция", kind: "small" },
            { text: "средняя порция", kind: "medium" },
            { text: "большая порция", kind: "large" },
        ],
    };

    let categoryTitles = {
        soup: "Выберите суп",
        main: "Выберите главное блюдо",
        drink: "Выберите напиток",
        salad: "Выберите салат или стартер",
        dessert: "Выберите десерт",
    };

    let soupsSection = createSection(
        "soup",
        categoryTitles.soup,
        categoryFilters.soup
    );
    let mainsSection = createSection(
        "main",
        categoryTitles.main,
        categoryFilters.main
    );
    let drinksSection = createSection(
        "drink",
        categoryTitles.drink,
        categoryFilters.drink
    );
    let saladsSection = createSection(
        "salad",
        categoryTitles.salad,
        categoryFilters.salad
    );
    let dessertsSection = createSection(
        "dessert",
        categoryTitles.dessert,
        categoryFilters.dessert
    );

    container.appendChild(soupsSection);
    container.appendChild(mainsSection);
    container.appendChild(drinksSection);
    container.appendChild(saladsSection);
    container.appendChild(dessertsSection);

    function getDishesByCategory(category) {
        let categoryDishes = [];
        let apiCategory = category === "main" ? "main-course" : category;
        for (let i = 0; i < dishes.length; i++) {
            if (dishes[i].category === apiCategory) {
                categoryDishes.push(dishes[i]);
            }
        }
        categoryDishes.sort(function (a, b) {
            if (a.name < b.name) {
                return -1;
            }
            if (a.name > b.name) {
                return 1;
            }
            return 0;
        });
        return categoryDishes;
    }

    let categories = ["soup", "main", "drink", "salad", "dessert"];
    for (let catIdx = 0; catIdx < categories.length; catIdx++) {
        let category = categories[catIdx];
        let categoryDishes = getDishesByCategory(category);
        let categoryGrid = document.querySelector(
            "[data-category='" + category + "'] .dishes-grid"
        );

        for (let i = 0; i < categoryDishes.length; i++) {
            let card = createDishCard(categoryDishes[i]);
            categoryGrid.appendChild(card);
        }
    }

    function createDishCard(dish) {
        let card = document.createElement("div");
        card.className = "dish";
        card.setAttribute("data-dish", dish.keyword);
        card.setAttribute("data-kind", dish.kind);
        card.setAttribute("data-dish-id", dish.id);

        let img = document.createElement("img");
        img.src = dish.image;
        img.alt = dish.name;
        card.appendChild(img);

        let price = document.createElement("p");
        price.className = "price";
        price.textContent = dish.price + "₽";
        card.appendChild(price);

        let name = document.createElement("p");
        name.className = "name";
        name.textContent = dish.name;
        card.appendChild(name);

        let weight = document.createElement("p");
        weight.className = "weight";
        weight.textContent = dish.count;
        card.appendChild(weight);

        let button = document.createElement("button");
        button.type = "button";
        button.textContent = "Добавить";
        button.onclick = function () {
            selectDish(null, card);
        };
        card.appendChild(button);

        return card;
    }

    let selected = {
        soup: null,
        main: null,
        drink: null,
        salad: null,
        dessert: null,
    };

    function saveOrderToLocalStorage() {
        let orderData = {
            soup_id: selected.soup ? selected.soup.id : null,
            main_course_id: selected.main ? selected.main.id : null,
            drink_id: selected.drink ? selected.drink.id : null,
            salad_id: selected.salad ? selected.salad.id : null,
            dessert_id: selected.dessert ? selected.dessert.id : null,
        };
        localStorage.setItem("order", JSON.stringify(orderData));
        console.log("Заказ сохранен в localStorage:", orderData);
        console.log("Текущий selected:", selected);
    }

    function loadSavedOrder() {
        let savedOrder = loadOrderFromLocalStorage();
        if (!savedOrder) {
            console.log("Нет сохраненного заказа в localStorage");
            return;
        }

        console.log("Загружен заказ из localStorage:", savedOrder);

        let categories = ["soup", "main", "drink", "salad", "dessert"];
        let categoryMap = {
            soup: "soup_id",
            main: "main_course_id",
            drink: "drink_id",
            salad: "salad_id",
            dessert: "dessert_id",
        };

        for (let i = 0; i < categories.length; i++) {
            let category = categories[i];
            let idKey = categoryMap[category];
            let dishId = savedOrder[idKey];

            if (dishId) {
                let apiCategory = category === "main" ? "main-course" : category;
                for (let j = 0; j < dishes.length; j++) {
                    if (dishes[j].id === dishId && dishes[j].category === apiCategory) {
                        selected[category] = dishes[j];
                        console.log("Найдено блюдо для категории", category, ":", dishes[j]);
                        let card = document.querySelector(
                            '[data-dish-id="' + dishId + '"]'
                        );
                        if (card) {
                            console.log("Карточка найдена для блюда ID", dishId);
                            let allDishes = document.querySelectorAll(
                                "[data-category='" + category + "'] .dish"
                            );
                            for (let k = 0; k < allDishes.length; k++) {
                                allDishes[k].classList.remove("selected");
                            }
                            card.classList.add("selected");
                        } else {
                            console.log("Карточка НЕ найдена для блюда ID", dishId);
                        }
                        break;
                    }
                }
            }
        }
    }

    function normalizeCategory(apiCategory) {
        return apiCategory === "main-course" ? "main" : apiCategory;
    }

    function selectDish(dish, card) {
        let dishKeyword = card.getAttribute("data-dish");
        let foundDish = null;
        for (let i = 0; i < dishes.length; i++) {
            if (dishes[i].keyword === dishKeyword) {
                foundDish = dishes[i];
                break;
            }
        }

        if (foundDish === null) {
            return;
        }

        let internalCategory = normalizeCategory(foundDish.category);

        let allDishes = document.querySelectorAll(
            "[data-category='" + internalCategory + "'] .dish"
        );
        for (let i = 0; i < allDishes.length; i++) {
            allDishes[i].classList.remove("selected");
        }
        card.classList.add("selected");

        selected[internalCategory] = foundDish;
        saveOrderToLocalStorage();
        updateOrderPanel();
    }

    function calculateTotal() {
        let total = 0;
        if (selected.soup) total += selected.soup.price;
        if (selected.main) total += selected.main.price;
        if (selected.drink) total += selected.drink.price;
        if (selected.salad) total += selected.salad.price;
        if (selected.dessert) total += selected.dessert.price;
        return total;
    }

    function isValidCombo() {
        let soupSelected = selected.soup !== null;
        let mainSelected = selected.main !== null;
        let drinkSelected = selected.drink !== null;
        let saladSelected = selected.salad !== null;

        if (soupSelected && mainSelected && saladSelected && drinkSelected) {
            return true;
        }
        if (soupSelected && mainSelected && drinkSelected) {
            return true;
        }
        if (soupSelected && saladSelected && drinkSelected) {
            return true;
        }
        if (mainSelected && saladSelected && drinkSelected) {
            return true;
        }
        if (mainSelected && drinkSelected) {
            return true;
        }

        return false;
    }

    function updateOrderPanel() {
        let panel = document.getElementById("order-panel");
        let totalPriceEl = document.getElementById("order-panel-total-price");
        let linkEl = document.getElementById("order-panel-link");

        let total = calculateTotal();
        let hasSelection = total > 0;

        if (!hasSelection) {
            panel.style.display = "none";
            return;
        }

        panel.style.display = "block";
        totalPriceEl.textContent = total + "₽";

        let isValid = isValidCombo();
        if (isValid) {
            linkEl.style.pointerEvents = "auto";
            linkEl.style.opacity = "1";
            linkEl.style.cursor = "pointer";
        } else {
            linkEl.style.pointerEvents = "none";
            linkEl.style.opacity = "0.5";
            linkEl.style.cursor = "not-allowed";
        }
    }

    function createSection(category, title, filters) {
        let section = document.createElement("section");
        section.setAttribute("data-category", category);

        let h2 = document.createElement("h2");
        h2.textContent = title;
        section.appendChild(h2);

        let filtersContainer = document.createElement("div");
        filtersContainer.className = "filters-container";

        for (let i = 0; i < filters.length; i++) {
            let filterButton = document.createElement("button");
            filterButton.type = "button";
            filterButton.className = "filter-button";
            filterButton.setAttribute("data-kind", filters[i].kind);
            filterButton.textContent = filters[i].text;
            filterButton.onclick = function () {
                toggleFilter(category, this);
            };
            filtersContainer.appendChild(filterButton);
        }

        section.appendChild(filtersContainer);

        let grid = document.createElement("div");
        grid.className = "dishes-grid";
        section.appendChild(grid);

        return section;
    }

    function toggleFilter(category, filterButton) {
        let isActive = filterButton.classList.contains("active");
        let kind = filterButton.getAttribute("data-kind");

        let allFilters = document.querySelectorAll(
            "[data-category='" + category + "'] .filter-button"
        );
        for (let i = 0; i < allFilters.length; i++) {
            allFilters[i].classList.remove("active");
        }

        if (isActive) {
            showAllDishes(category);
            return;
        }

        filterButton.classList.add("active");

        let categorySection = document.querySelector(
            "[data-category='" + category + "']"
        );
        let dishCards = categorySection.querySelectorAll(".dish");

        for (let i = 0; i < dishCards.length; i++) {
            let dishKind = dishCards[i].getAttribute("data-kind");
            if (dishKind === kind) {
                dishCards[i].style.display = "";
            } else {
                dishCards[i].style.display = "none";
            }
        }
    }

    function showAllDishes(category) {
        let categorySection = document.querySelector(
            "[data-category='" + category + "']"
        );
        let dishCards = categorySection.querySelectorAll(".dish");

        for (let i = 0; i < dishCards.length; i++) {
            dishCards[i].style.display = "";
        }
    }

    loadSavedOrder();
    updateOrderPanel();
});
