document.addEventListener("DOMContentLoaded", function () {
    let container = document.querySelector("main .container");
    container.innerHTML = "";

    let soupsSection = createSection("soup", "Выберите суп");
    let mainsSection = createSection("main", "Выберите главное блюдо");
    let drinksSection = createSection("drink", "Выберите напиток");
    container.appendChild(soupsSection);
    container.appendChild(mainsSection);
    container.appendChild(drinksSection);

    let soups = [];
    for (let i = 0; i < dishes.length; i++) {
        if (dishes[i].category === "soup") {
            soups.push(dishes[i]);
        }
    }
    soups.sort(function (a, b) {
        if (a.name < b.name) {
            return -1;
        }
        if (a.name > b.name) {
            return 1;
        }
        return 0;
    });

    let mains = [];
    for (let i = 0; i < dishes.length; i++) {
        if (dishes[i].category === "main") {
            mains.push(dishes[i]);
        }
    }
    mains.sort(function (a, b) {
        if (a.name < b.name) {
            return -1;
        }
        if (a.name > b.name) {
            return 1;
        }
        return 0;
    });

    let drinks = [];
    for (let i = 0; i < dishes.length; i++) {
        if (dishes[i].category === "drink") {
            drinks.push(dishes[i]);
        }
    }
    drinks.sort(function (a, b) {
        if (a.name < b.name) {
            return -1;
        }
        if (a.name > b.name) {
            return 1;
        }
        return 0;
    });

    let soupGrid = document.querySelector(
        "[data-category='soup'] .dishes-grid"
    );
    for (let i = 0; i < soups.length; i++) {
        let card = createDishCard(soups[i]);
        soupGrid.appendChild(card);
    }

    let mainGrid = document.querySelector(
        "[data-category='main'] .dishes-grid"
    );
    for (let i = 0; i < mains.length; i++) {
        let card = createDishCard(mains[i]);
        mainGrid.appendChild(card);
    }

    let drinkGrid = document.querySelector(
        "[data-category='drink'] .dishes-grid"
    );
    for (let i = 0; i < drinks.length; i++) {
        let card = createDishCard(drinks[i]);
        drinkGrid.appendChild(card);
    }

    function createDishCard(dish) {
        let card = document.createElement("div");
        card.className = "dish";
        card.setAttribute("data-dish", dish.keyword);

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
    };

    let orderForm = document.querySelector("form");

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

        let allDishes = document.querySelectorAll(
            "[data-category='" + foundDish.category + "'] .dish"
        );
        for (let i = 0; i < allDishes.length; i++) {
            allDishes[i].classList.remove("selected");
        }
        card.classList.add("selected");

        selected[foundDish.category] = foundDish;
        updateOrderForm();
    }

    function updateOrderForm() {
        let soupDiv = document.querySelector("#order-soup");
        let mainDiv = document.querySelector("#order-main");
        let drinkDiv = document.querySelector("#order-drink");
        let totalDiv = document.querySelector("#order-total");

        let soupInput = document.querySelector("#soup_keyword");
        let mainInput = document.querySelector("#main_keyword");
        let drinkInput = document.querySelector("#drink_keyword");

        let soupH4 = document.querySelector(".order_block h4:nth-of-type(1)");
        let mainH4 = document.querySelector(".order_block h4:nth-of-type(2)");
        let drinkH4 = document.querySelector(".order_block h4:nth-of-type(3)");

        if (
            selected.soup === null &&
            selected.main === null &&
            selected.drink === null
        ) {
            soupDiv.innerHTML = '<p class="empty">Ничего не выбрано</p>';
            mainDiv.innerHTML = "";
            drinkDiv.innerHTML = "";

            if (soupH4) {
                soupH4.style.display = "none";
            }
            if (mainH4) {
                mainH4.style.display = "none";
            }
            if (drinkH4) {
                drinkH4.style.display = "none";
            }

            totalDiv.innerHTML = "";
            totalDiv.style.display = "none";

            soupInput.value = "";
            mainInput.value = "";
            drinkInput.value = "";

            return;
        }

        if (soupH4) {
            soupH4.style.display = "";
        }
        if (mainH4) {
            mainH4.style.display = "";
        }
        if (drinkH4) {
            drinkH4.style.display = "";
        }

        let total = 0;

        if (selected.soup !== null) {
            soupDiv.innerHTML =
                selected.soup.name + " " + selected.soup.price + "₽";
            soupInput.value = selected.soup.keyword;
            total = total + selected.soup.price;
        } else {
            soupDiv.innerHTML = '<p class="empty">Блюдо не выбрано</p>';
            soupInput.value = "";
        }

        if (selected.main !== null) {
            mainDiv.innerHTML =
                selected.main.name + " " + selected.main.price + "₽";
            mainInput.value = selected.main.keyword;
            total = total + selected.main.price;
        } else {
            mainDiv.innerHTML = '<p class="empty">Блюдо не выбрано</p>';
            mainInput.value = "";
        }

        if (selected.drink !== null) {
            drinkDiv.innerHTML =
                selected.drink.name + " " + selected.drink.price + "₽";
            drinkInput.value = selected.drink.keyword;
            total = total + selected.drink.price;
        } else {
            drinkDiv.innerHTML = '<p class="empty">Напиток не выбран</p>';
            drinkInput.value = "";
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

            updateOrderForm();
        }, 0);
    });

    updateOrderForm();

    function createSection(category, title) {
        let section = document.createElement("section");
        section.setAttribute("data-category", category);

        let h2 = document.createElement("h2");
        h2.textContent = title;
        section.appendChild(h2);

        let grid = document.createElement("div");
        grid.className = "dishes-grid";
        section.appendChild(grid);

        return section;
    }
});
