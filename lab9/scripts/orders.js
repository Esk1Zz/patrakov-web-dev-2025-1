/* eslint-disable no-use-before-define */
/* eslint-disable max-len */
let dishes = [];
let selectedDishes = {
    soup: null,
    main: null,
    drink: null,
    salad: null,
    dessert: null,
}; ``;

const API_URL = "https://edu.std-900.ist.mospolytech.ru/labs/api";

const API_KEY = "646bab77-0be2-4774-b9f0-368181f11afe";

async function loadDishes() {
    try {
        let response = await fetch(`${API_URL}/dishes`);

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

function saveOrderToLocalStorage() {
    let orderData = {
        soup_id: selectedDishes.soup ? selectedDishes.soup.id : null,
        main_course_id: selectedDishes.main ? selectedDishes.main.id : null,
        drink_id: selectedDishes.drink ? selectedDishes.drink.id : null,
        salad_id: selectedDishes.salad ? selectedDishes.salad.id : null,
        dessert_id: selectedDishes.dessert ? selectedDishes.dessert.id : null,
    };
    localStorage.setItem("order", JSON.stringify(orderData));
}

function clearOrderFromLocalStorage() {
    localStorage.removeItem("order");
}

function findDishById(dishId) {
    for (let i = 0; i < dishes.length; i++) {
        if (dishes[i].id === dishId) {
            return dishes[i];
        }
    }
    return null;
}

function loadSelectedDishes() {
    let savedOrder = loadOrderFromLocalStorage();
    if (!savedOrder) {
        console.log("Нет сохраненного заказа в localStorage");
        return;
    }

    console.log("Загружен заказ из localStorage:", savedOrder);

    if (savedOrder.soup_id) {
        selectedDishes.soup = findDishById(savedOrder.soup_id);
        console.log("Найден суп:", selectedDishes.soup);
    }
    if (savedOrder.main_course_id) {
        selectedDishes.main = findDishById(savedOrder.main_course_id);
        console.log("Найдено главное блюдо:", selectedDishes.main);
    }
    if (savedOrder.drink_id) {
        selectedDishes.drink = findDishById(savedOrder.drink_id);
        console.log("Найден напиток:", selectedDishes.drink);
    }
    if (savedOrder.salad_id) {
        selectedDishes.salad = findDishById(savedOrder.salad_id);
        console.log("Найден салат:", selectedDishes.salad);
    }
    if (savedOrder.dessert_id) {
        selectedDishes.dessert = findDishById(savedOrder.dessert_id);
        console.log("Найден десерт:", selectedDishes.dessert);
    }
}

function createDishCard(dish, category) {
    let card = document.createElement("div");
    card.className = "dish";
    card.setAttribute("data-dish-id", dish.id);
    card.setAttribute("data-category", category);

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
    button.textContent = "Удалить";
    button.onclick = function () {
        removeDish(category);
    };
    card.appendChild(button);

    return card;
}

function removeDish(category) {
    selectedDishes[category] = null;
    saveOrderToLocalStorage();
    renderOrderComposition();
    updateOrderForm();
}

function renderOrderComposition() {
    let container = document.getElementById("order-composition-content");
    container.innerHTML = "";

    let allSelectedDishes = [];
    let categories = ["soup", "main", "drink", "salad", "dessert"];

    for (let i = 0; i < categories.length; i++) {
        let category = categories[i];
        let dish = selectedDishes[category];
        if (dish) {
            allSelectedDishes.push({ dish: dish, category: category });
        }
    }

    if (allSelectedDishes.length === 0) {
        container.innerHTML =
            '<p>Ничего не выбрано. Чтобы добавить блюда в заказ, перейдите на страницу <a href="packalunch.html">Собрать ланч</a>.</p>';
        return;
    }

    let grid = document.createElement("div");
    grid.className = "dishes-grid";

    for (let i = 0; i < allSelectedDishes.length; i++) {
        let item = allSelectedDishes[i];
        let card = createDishCard(item.dish, item.category);
        grid.appendChild(card);
    }

    container.appendChild(grid);
}

function updateOrderForm() {
    let soupDiv = document.querySelector("#order-soup");
    let mainDiv = document.querySelector("#order-main");
    let drinkDiv = document.querySelector("#order-drink");
    let saladDiv = document.querySelector("#order-salad");
    let dessertDiv = document.querySelector("#order-dessert");
    let totalDiv = document.querySelector("#order-total");

    let soupH4 = document.querySelector(".order_block h4:nth-of-type(1)");
    let mainH4 = document.querySelector(".order_block h4:nth-of-type(2)");
    let drinkH4 = document.querySelector(".order_block h4:nth-of-type(3)");
    let saladH4 = document.querySelector(".order_block h4:nth-of-type(4)");
    let dessertH4 = document.querySelector(".order_block h4:nth-of-type(5)");

    let hasSelection =
        selectedDishes.soup !== null ||
        selectedDishes.main !== null ||
        selectedDishes.drink !== null ||
        selectedDishes.salad !== null ||
        selectedDishes.dessert !== null;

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

        return;
    }

    if (soupH4) soupH4.style.display = "";
    if (mainH4) mainH4.style.display = "";
    if (drinkH4) drinkH4.style.display = "";
    if (saladH4) saladH4.style.display = "";
    if (dessertH4) dessertH4.style.display = "";

    let total = 0;

    if (selectedDishes.soup !== null) {
        soupDiv.innerHTML =
            selectedDishes.soup.name + " " + selectedDishes.soup.price + "₽";
        total += selectedDishes.soup.price;
    } else {
        soupDiv.innerHTML = '<p class="empty">Блюдо не выбрано</p>';
    }

    if (selectedDishes.main !== null) {
        mainDiv.innerHTML =
            selectedDishes.main.name + " " + selectedDishes.main.price + "₽";
        total += selectedDishes.main.price;
    } else {
        mainDiv.innerHTML = '<p class="empty">Блюдо не выбрано</p>';
    }

    if (selectedDishes.drink !== null) {
        drinkDiv.innerHTML =
            selectedDishes.drink.name + " " + selectedDishes.drink.price + "₽";
        total += selectedDishes.drink.price;
    } else {
        drinkDiv.innerHTML = '<p class="empty">Напиток не выбран</p>';
    }

    if (selectedDishes.salad !== null) {
        if (saladDiv)
            saladDiv.innerHTML =
                selectedDishes.salad.name + " " + selectedDishes.salad.price + "₽";
        total += selectedDishes.salad.price;
    } else {
        if (saladDiv)
            saladDiv.innerHTML = '<p class="empty">Блюдо не выбрано</p>';
    }

    if (selectedDishes.dessert !== null) {
        if (dessertDiv)
            dessertDiv.innerHTML =
                selectedDishes.dessert.name + " " + selectedDishes.dessert.price + "₽";
        total += selectedDishes.dessert.price;
    } else {
        if (dessertDiv)
            dessertDiv.innerHTML = '<p class="empty">Блюдо не выбрано</p>';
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

function isValidCombo() {
    let soupSelected = selectedDishes.soup !== null;
    let mainSelected = selectedDishes.main !== null;
    let drinkSelected = selectedDishes.drink !== null;
    let saladSelected = selectedDishes.salad !== null;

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

function showError(message) {
    alert("Ошибка: " + message);
}

function showSuccess(message) {
    alert(message);
}

async function submitOrder(formData) {
    try {
        if (!isValidCombo()) {
            showError("Состав заказа не соответствует ни одному из доступных вариантов комбо.");
            return false;
        }

        let subscribeValue = formData.get("subscribe");
        let orderData = {
            full_name: formData.get("full_name"),
            email: formData.get("email"),
            subscribe: subscribeValue === "1" ? 1 : 0,
            phone: formData.get("phone"),
            delivery_address: formData.get("delivery_address"),
            delivery_type: formData.get("delivery_type"),
            comment: formData.get("comment") || "",
        };

        if (orderData.delivery_type === "by_time") {
            let deliveryTime = formData.get("delivery_time");
            if (!deliveryTime) {
                showError("Укажите время доставки.");
                return false;
            }
            let now = new Date();
            let [hours, minutes] = deliveryTime.split(":");
            let deliveryDate = new Date();
            deliveryDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
            if (deliveryDate < now) {
                showError("Время доставки не может быть раньше текущего времени.");
                return false;
            }
            orderData.delivery_time = deliveryTime;
        }

        if (selectedDishes.soup) {
            orderData.soup_id = selectedDishes.soup.id;
        }
        if (selectedDishes.main) {
            orderData.main_course_id = selectedDishes.main.id;
        }
        if (selectedDishes.drink) {
            orderData.drink_id = selectedDishes.drink.id;
        }
        if (selectedDishes.salad) {
            orderData.salad_id = selectedDishes.salad.id;
        }
        if (selectedDishes.dessert) {
            orderData.dessert_id = selectedDishes.dessert.id;
        }

        let url = `${API_URL}/orders?api_key=${API_KEY}`;
        let response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(orderData),
        });

        if (!response.ok) {
            let errorData = await response.json().catch(() => ({ error: "Неизвестная ошибка" }));
            throw new Error(errorData.error || "Ошибка при отправке заказа");
        }

        let result = await response.json();
        console.log("Заказ успешно создан:", result);

        clearOrderFromLocalStorage();
        showSuccess("Заказ успешно оформлен!");

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);

        return true;
    } catch (error) {
        console.error("Ошибка при отправке заказа:", error);
        showError(error.message || "Не удалось оформить заказ. Попробуйте еще раз.");
        return false;
    }
}

document.addEventListener("DOMContentLoaded", async function () {
    await loadDishes();
    console.log("Блюда загружены, количество:", dishes.length);
    loadSelectedDishes();
    console.log("Выбранные блюда загружены:", selectedDishes);
    renderOrderComposition();
    updateOrderForm();

    let deliveryTypeRadios = document.querySelectorAll('input[name="delivery_type"]');
    let deliveryTimeInput = document.getElementById("delivery_time");
    let deliveryTimeLabel = document.querySelector('label[for="delivery_time"]');

    function updateDeliveryTimeVisibility() {
        let selectedType = document.querySelector('input[name="delivery_type"]:checked').value;
        if (selectedType === "by_time") {
            deliveryTimeInput.required = true;
            deliveryTimeInput.style.display = "block";
            if (deliveryTimeLabel) deliveryTimeLabel.style.display = "block";
        } else {
            deliveryTimeInput.required = false;
            deliveryTimeInput.style.display = "none";
            if (deliveryTimeLabel) deliveryTimeLabel.style.display = "none";
        }
    }

    for (let i = 0; i < deliveryTypeRadios.length; i++) {
        deliveryTypeRadios[i].addEventListener("change", updateDeliveryTimeVisibility);
    }
    updateDeliveryTimeVisibility();

    let form = document.getElementById("order-form");
    form.addEventListener("reset", function () {
        setTimeout(function () {
            selectedDishes.soup = null;
            selectedDishes.main = null;
            selectedDishes.drink = null;
            selectedDishes.salad = null;
            selectedDishes.dessert = null;

            clearOrderFromLocalStorage();

            renderOrderComposition();
            updateOrderForm();
        }, 0);
    });

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        let formData = new FormData(form);
        await submitOrder(formData);
    });
});

