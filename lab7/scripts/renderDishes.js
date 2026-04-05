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
        // API возвращает главные блюда как "main-course", а не "main"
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

    let orderForm = document.querySelector("form");

    // Преобразование категории API в внутреннюю категорию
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

        // Преобразуем категорию API в внутреннюю категорию
        let internalCategory = normalizeCategory(foundDish.category);

        let allDishes = document.querySelectorAll(
            "[data-category='" + internalCategory + "'] .dish"
        );
        for (let i = 0; i < allDishes.length; i++) {
            allDishes[i].classList.remove("selected");
        }
        card.classList.add("selected");

        selected[internalCategory] = foundDish;
        updateOrderForm();
    }

    function updateOrderForm() {
        let soupDiv = document.querySelector("#order-soup");
        let mainDiv = document.querySelector("#order-main");
        let drinkDiv = document.querySelector("#order-drink");
        let saladDiv = document.querySelector("#order-salad");
        let dessertDiv = document.querySelector("#order-dessert");
        let totalDiv = document.querySelector("#order-total");

        let soupInput = document.querySelector("#soup_keyword");
        let mainInput = document.querySelector("#main_keyword");
        let drinkInput = document.querySelector("#drink_keyword");
        let saladInput = document.querySelector("#salad_keyword");
        let dessertInput = document.querySelector("#dessert_keyword");

        let soupH4 = document.querySelector(".order_block h4:nth-of-type(1)");
        let mainH4 = document.querySelector(".order_block h4:nth-of-type(2)");
        let drinkH4 = document.querySelector(".order_block h4:nth-of-type(3)");
        let saladH4 = document.querySelector(".order_block h4:nth-of-type(4)");
        let dessertH4 = document.querySelector(
            ".order_block h4:nth-of-type(5)"
        );

        let hasSelection =
            selected.soup !== null ||
            selected.main !== null ||
            selected.drink !== null ||
            selected.salad !== null ||
            selected.dessert !== null;

        if (!hasSelection) {
            soupDiv.innerHTML = '<p class="empty">Ничего не выбрано</p>';
            mainDiv.innerHTML = "";
            drinkDiv.innerHTML = "";
            if (saladDiv) saladDiv.innerHTML = "";
            if (dessertDiv) dessertDiv.innerHTML = "";

            if (soupH4) soupH4.style.display = "none";
            if (mainH4) mainH4.style.display = "none";
            if (drinkH4) drinkH4.style.display = "none";
            if (saladH4) saladH4.style.display = "none";
            if (dessertH4) dessertH4.style.display = "none";

            totalDiv.innerHTML = "";
            totalDiv.style.display = "none";

            if (soupInput) soupInput.value = "";
            if (mainInput) mainInput.value = "";
            if (drinkInput) drinkInput.value = "";
            if (saladInput) saladInput.value = "";
            if (dessertInput) dessertInput.value = "";

            return;
        }

        if (soupH4) soupH4.style.display = "";
        if (mainH4) mainH4.style.display = "";
        if (drinkH4) drinkH4.style.display = "";
        if (saladH4) saladH4.style.display = "";
        if (dessertH4) dessertH4.style.display = "";

        let total = 0;

        if (selected.soup !== null) {
            soupDiv.innerHTML =
                selected.soup.name + " " + selected.soup.price + "₽";
            if (soupInput) soupInput.value = selected.soup.keyword;
            total = total + selected.soup.price;
        } else {
            soupDiv.innerHTML = '<p class="empty">Блюдо не выбрано</p>';
            if (soupInput) soupInput.value = "";
        }

        if (selected.main !== null) {
            mainDiv.innerHTML =
                selected.main.name + " " + selected.main.price + "₽";
            if (mainInput) mainInput.value = selected.main.keyword;
            total = total + selected.main.price;
        } else {
            mainDiv.innerHTML = '<p class="empty">Блюдо не выбрано</p>';
            if (mainInput) mainInput.value = "";
        }

        if (selected.drink !== null) {
            drinkDiv.innerHTML =
                selected.drink.name + " " + selected.drink.price + "₽";
            if (drinkInput) drinkInput.value = selected.drink.keyword;
            total = total + selected.drink.price;
        } else {
            drinkDiv.innerHTML = '<p class="empty">Напиток не выбран</p>';
            if (drinkInput) drinkInput.value = "";
        }

        if (selected.salad !== null) {
            if (saladDiv)
                saladDiv.innerHTML =
                    selected.salad.name + " " + selected.salad.price + "₽";
            if (saladInput) saladInput.value = selected.salad.keyword;
            total = total + selected.salad.price;
        } else {
            if (saladDiv)
                saladDiv.innerHTML = '<p class="empty">Блюдо не выбрано</p>';
            if (saladInput) saladInput.value = "";
        }

        if (selected.dessert !== null) {
            if (dessertDiv)
                dessertDiv.innerHTML =
                    selected.dessert.name + " " + selected.dessert.price + "₽";
            if (dessertInput) dessertInput.value = selected.dessert.keyword;
            total = total + selected.dessert.price;
        } else {
            if (dessertDiv)
                dessertDiv.innerHTML = '<p class="empty">Блюдо не выбрано</p>';
            if (dessertInput) dessertInput.value = "";
        }

        if (total > 0) {
            totalDiv.innerHTML =
                "<p><b>Стоимость заказа</b><br>" + total + "₽</p>";
            totalDiv.style.display = "";
        } else {
            totalDiv.innerHTML = "";
            totalDiv.style.display = "none";
        }
    }

    orderForm.addEventListener("reset", function () {
        setTimeout(function () {
            let selectedCards = document.querySelectorAll(".dish.selected");
            for (let i = 0; i < selectedCards.length; i++) {
                selectedCards[i].classList.remove("selected");
            }
            selected.soup = null;
            selected.main = null;
            selected.drink = null;
            selected.salad = null;
            selected.dessert = null;

            updateOrderForm();
        }, 0);
    });

    function getValidationMessage() {
        let soupSelected = selected.soup !== null;
        let mainSelected = selected.main !== null;
        let drinkSelected = selected.drink !== null;
        let saladSelected = selected.salad !== null;
        let dessertSelected = selected.dessert !== null;

        if (
            !soupSelected &&
            !mainSelected &&
            !drinkSelected &&
            !saladSelected &&
            !dessertSelected
        ) {
            return {
                text: "Ничего не выбрано. Выберите блюда для заказа",
                icon: "images/icons/main.png",
            };
        }

        if (soupSelected && !mainSelected && !saladSelected) {
            return {
                text: "Выберите главное блюдо/салат/стартер",
                icon: "images/icons/soup.png",
            };
        }

        if (saladSelected && !soupSelected && !mainSelected) {
            return {
                text: "Выберите суп или главное блюдо",
                icon: "images/icons/salad.png",
            };
        }

        if (
            (drinkSelected || dessertSelected) &&
            !soupSelected &&
            !mainSelected &&
            !saladSelected
        ) {
            return {
                text: "Выберите главное блюдо",
                icon: "images/icons/drink.png",
            };
        }

        if (!drinkSelected && (soupSelected || mainSelected || saladSelected)) {
            return {
                text: "Выберите напиток",
                icon: "images/icons/drink.png",
            };
        }

        let isCombo1 =
            soupSelected && mainSelected && saladSelected && drinkSelected;
        let isCombo2 = soupSelected && mainSelected && drinkSelected;
        let isCombo3 = soupSelected && saladSelected && drinkSelected;
        let isCombo4 = mainSelected && saladSelected && drinkSelected;
        let isCombo5 = mainSelected && drinkSelected;

        if (isCombo1 || isCombo2 || isCombo3 || isCombo4 || isCombo5) {
            return null;
        }

        return {
            text: "Состав ланча не соответствует ни одному из доступных вариантов. Пожалуйста, проверьте выбранные блюда.",
            icon: "images/icons/desert.png",
        };
    }

    function showNotification(message, iconSrc) {
        let existing = document.querySelector(".notification-overlay");
        if (existing) {
            existing.remove();
        }

        let overlay = document.createElement("div");
        overlay.className = "notification-overlay";

        let box = document.createElement("div");
        box.className = "notification-content";

        let text = document.createElement("p");
        text.className = "notification-text";
        text.textContent = message;
        box.appendChild(text);

        let btn = document.createElement("button");
        btn.type = "button";
        btn.className = "notification-button";
        btn.textContent = "Окей";
        btn.addEventListener("click", function () {
            overlay.remove();
        });
        box.appendChild(btn);

        overlay.appendChild(box);
        document.body.appendChild(overlay);
    }

    orderForm.addEventListener("submit", function (event) {
        let validationResult = getValidationMessage();
        if (validationResult) {
            event.preventDefault();
            showNotification(validationResult.text, validationResult.icon);
        }
    });

    updateOrderForm();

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
});
