/* eslint-disable no-use-before-define */
/* eslint-disable max-len */
const API_URL = "https://edu.std-900.ist.mospolytech.ru/labs/api";
const API_KEY = "646bab77-0be2-4774-b9f0-368181f11afe";

let orders = [];
let dishes = [];
let currentOrderId = null;

async function loadDishes() {
    try {
        let response = await fetch(`${API_URL}/dishes`);
        if (!response.ok) {
            throw new Error("Ошибка загрузки данных: " + response.status);
        }
        dishes = await response.json();
    } catch (error) {
        console.error("Ошибка при загрузке блюд:", error);
        dishes = [];
    }
}

async function loadOrders() {
    try {
        let response = await fetch(`${API_URL}/orders?api_key=${API_KEY}`);

        if (!response.ok) {
            let errorData = await response.json().catch(() => ({ error: "Неизвестная ошибка" }));
            throw new Error(errorData.error || "Ошибка при загрузке заказов");
        }

        orders = await response.json();

        orders.sort((a, b) => {
            let dateA = new Date(a.created_at);
            let dateB = new Date(b.created_at);
            return dateB - dateA;
        });

        renderOrders();
    } catch (error) {
        console.error("Ошибка при загрузке заказов:", error);
        showNotification(error.message || "Не удалось загрузить заказы", "error");
        let ordersList = document.getElementById("orders-list");
        if (ordersList) {
            ordersList.innerHTML = '<tr><td colspan="6" class="error">Ошибка загрузки заказов. Проверьте подключение к интернету.</td></tr>';
        }
    }
}

function getDishName(dishId) {
    if (!dishId) return null;
    for (let i = 0; i < dishes.length; i++) {
        if (dishes[i].id === dishId) {
            return dishes[i].name;
        }
    }
    return null;
}

function formatDate(dateString) {
    let date = new Date(dateString);
    let day = String(date.getDate()).padStart(2, "0");
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let year = date.getFullYear();
    return `${day}.${month}.${year}`;
}

function formatDateTime(dateString) {
    let date = new Date(dateString);
    let day = String(date.getDate()).padStart(2, "0");
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let year = date.getFullYear();
    let hours = String(date.getHours()).padStart(2, "0");
    let minutes = String(date.getMinutes()).padStart(2, "0");
    return `${day}.${month}.${year} ${hours}:${minutes}`;
}

function formatDeliveryTime(order) {
    if (order.delivery_type === "by_time" && order.delivery_time) {
        return order.delivery_time;
    }
    return "Как можно скорее (с 7:00 до 23:00)";
}

function getDishWithPrice(dishId) {
    if (!dishId) return null;
    for (let i = 0; i < dishes.length; i++) {
        if (dishes[i].id === dishId) {
            return {
                name: dishes[i].name,
                price: dishes[i].price
            };
        }
    }
    return null;
}

function getOrderDishNames(order) {
    let dishNames = [];

    if (order.soup_id) {
        let name = getDishName(order.soup_id);
        if (name) dishNames.push(name);
    }
    if (order.main_course_id) {
        let name = getDishName(order.main_course_id);
        if (name) dishNames.push(name);
    }
    if (order.salad_id) {
        let name = getDishName(order.salad_id);
        if (name) dishNames.push(name);
    }
    if (order.drink_id) {
        let name = getDishName(order.drink_id);
        if (name) dishNames.push(name);
    }
    if (order.dessert_id) {
        let name = getDishName(order.dessert_id);
        if (name) dishNames.push(name);
    }

    return dishNames.join(", ");
}

function calculateOrderTotal(order) {
    let total = 0;

    if (order.soup_id) {
        let dish = dishes.find(d => d.id === order.soup_id);
        if (dish) total += dish.price;
    }
    if (order.main_course_id) {
        let dish = dishes.find(d => d.id === order.main_course_id);
        if (dish) total += dish.price;
    }
    if (order.salad_id) {
        let dish = dishes.find(d => d.id === order.salad_id);
        if (dish) total += dish.price;
    }
    if (order.drink_id) {
        let dish = dishes.find(d => d.id === order.drink_id);
        if (dish) total += dish.price;
    }
    if (order.dessert_id) {
        let dish = dishes.find(d => d.id === order.dessert_id);
        if (dish) total += dish.price;
    }

    return total;
}

function renderOrders() {
    let ordersList = document.getElementById("orders-list");
    let noOrders = document.getElementById("no-orders");
    let ordersTableContainer = document.getElementById("orders-table-container");

    if (orders.length === 0) {
        ordersTableContainer.style.display = "none";
        noOrders.style.display = "block";
        return;
    }

    ordersTableContainer.style.display = "block";
    noOrders.style.display = "none";

    ordersList.innerHTML = "";

    for (let i = 0; i < orders.length; i++) {
        let order = orders[i];
        let orderRow = createOrderRow(order, i + 1);
        ordersList.appendChild(orderRow);
    }
}

function createOrderRow(order, index) {
    let row = document.createElement("tr");
    row.className = "order-row";

    let dishNames = getOrderDishNames(order);
    let total = calculateOrderTotal(order);
    let deliveryTime = formatDeliveryTime(order);
    let orderDate = formatDate(order.created_at);

    row.innerHTML = `
        <td>${index}</td>
        <td>${orderDate}</td>
        <td>${dishNames || "Нет блюд"}</td>
        <td>${total}₽</td>
        <td>${deliveryTime}</td>
        <td>
            <div class="order-actions">
                <button class="btn-icon" onclick="showOrderDetails(${order.id})" title="Подробнее">
                    <i class="bi bi-eye"></i>
                </button>
                <button class="btn-icon" onclick="showEditModal(${order.id})" title="Редактировать">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn-icon btn-icon-danger" onclick="showDeleteModal(${order.id})" title="Удалить">
                    <i class="bi bi-trash"></i>
                </button>
            </div>
        </td>
    `;

    return row;
}

function showOrderDetails(orderId) {
    let order = orders.find(o => o.id === orderId);
    if (!order) return;

    let total = calculateOrderTotal(order);
    let deliveryTime = formatDeliveryTime(order);
    let orderDateTime = formatDateTime(order.created_at);

    let mainCourse = getDishWithPrice(order.main_course_id);
    let drink = getDishWithPrice(order.drink_id);
    let dessert = getDishWithPrice(order.dessert_id);
    let soup = getDishWithPrice(order.soup_id);
    let salad = getDishWithPrice(order.salad_id);

    let deliveryTimeDisplay = order.delivery_type === "by_time" && order.delivery_time
        ? order.delivery_time
        : "";

    let detailsHtml = `
        <div class="order-details">
            <div class="order-details-date">
                <p><strong>Дата оформления</strong> - ${orderDateTime}</p>
            </div>
            
            <div class="order-details-section">
                <h4>Доставка</h4>
                <div class="order-details-field-row">
                    <strong>Имя получателя</strong>
                    <span>${order.full_name || "-"}</span>
                </div>
                <div class="order-details-field-row">
                    <strong>Адрес доставки</strong>
                    <span>${order.delivery_address || "-"}</span>
                </div>
                <div class="order-details-field-row">
                    <strong>Время доставки</strong>
                    <span>${deliveryTimeDisplay}</span>
                </div>
                <div class="order-details-field-row">
                    <strong>Телефон</strong>
                    <span>${order.phone || "-"}</span>
                </div>
                <div class="order-details-field-row">
                    <strong>Email</strong>
                    <span>${order.email || "-"}</span>
                </div>
            </div>
            
            ${order.comment ? `
            <div class="order-details-section">
                <h4>Комментарий</h4>
                <div class="order-details-comment">
                    ${order.comment}
                </div>
            </div>
            ` : ""}
            
            <div class="order-details-section">
                <h4>Состав заказа</h4>
                ${mainCourse ? `
                <div class="order-details-dish">
                    <strong>Основное блюдо</strong>
                    <span>${mainCourse.name} (${mainCourse.price}₽)</span>
                </div>
                ` : ""}
                ${drink ? `
                <div class="order-details-dish">
                    <strong>Напиток</strong>
                    <span>${drink.name} (${drink.price}₽)</span>
                </div>
                ` : ""}
                ${dessert ? `
                <div class="order-details-dish">
                    <strong>Десерт</strong>
                    <span>${dessert.name} (${dessert.price}₽)</span>
                </div>
                ` : ""}
                ${soup ? `
                <div class="order-details-dish">
                    <strong>Суп</strong>
                    <span>${soup.name} (${soup.price}₽)</span>
                </div>
                ` : ""}
                ${salad ? `
                <div class="order-details-dish">
                    <strong>Салат</strong>
                    <span>${salad.name} (${salad.price}₽)</span>
                </div>
                ` : ""}
            </div>
            
            <div class="order-details-total">
                <strong>Стоимость: ${total}₽</strong>
            </div>
        </div>
    `;

    document.getElementById("details-modal-body").innerHTML = detailsHtml;
    document.getElementById("details-modal").style.display = "flex";
}

function showEditModal(orderId) {
    let order = orders.find(o => o.id === orderId);
    if (!order) return;

    currentOrderId = orderId;

    let orderDateTime = formatDateTime(order.created_at);
    document.getElementById("edit-order-date-value").textContent = orderDateTime;

    document.getElementById("edit-full_name").value = order.full_name || "";
    document.getElementById("edit-email").value = order.email || "";
    document.getElementById("edit-phone").value = order.phone || "";
    document.getElementById("edit-delivery_address").value = order.delivery_address || "";
    document.getElementById("edit-comment").value = order.comment || "";

    let deliveryTypeRadios = document.querySelectorAll('#edit-order-form input[name="delivery_type"]');
    for (let i = 0; i < deliveryTypeRadios.length; i++) {
        if (deliveryTypeRadios[i].value === order.delivery_type) {
            deliveryTypeRadios[i].checked = true;
        }
    }

    let deliveryTimeInput = document.getElementById("edit-delivery_time");
    let deliveryTimeLabel = document.querySelector('label[for="edit-delivery_time"]');

    if (order.delivery_type === "by_time" && order.delivery_time) {
        deliveryTimeInput.value = order.delivery_time;
        deliveryTimeInput.style.display = "block";
        deliveryTimeInput.required = true;
        if (deliveryTimeLabel) deliveryTimeLabel.style.display = "block";
    } else {
        deliveryTimeInput.style.display = "none";
        deliveryTimeInput.required = false;
        if (deliveryTimeLabel) deliveryTimeLabel.style.display = "none";
    }

    let total = calculateOrderTotal(order);
    let mainCourse = getDishWithPrice(order.main_course_id);
    let drink = getDishWithPrice(order.drink_id);
    let dessert = getDishWithPrice(order.dessert_id);
    let soup = getDishWithPrice(order.soup_id);
    let salad = getDishWithPrice(order.salad_id);

    let dishesHtml = "";
    if (mainCourse) {
        dishesHtml += `<div class="edit-order-dish"><strong>Основное блюдо</strong> <span>${mainCourse.name} (${mainCourse.price}₽)</span></div>`;
    }
    if (drink) {
        dishesHtml += `<div class="edit-order-dish"><strong>Напиток</strong> <span>${drink.name} (${drink.price}₽)</span></div>`;
    }
    if (dessert) {
        dishesHtml += `<div class="edit-order-dish"><strong>Десерт</strong> <span>${dessert.name} (${dessert.price}₽)</span></div>`;
    }
    if (soup) {
        dishesHtml += `<div class="edit-order-dish"><strong>Суп</strong> <span>${soup.name} (${soup.price}₽)</span></div>`;
    }
    if (salad) {
        dishesHtml += `<div class="edit-order-dish"><strong>Салат</strong> <span>${salad.name} (${salad.price}₽)</span></div>`;
    }

    document.getElementById("edit-order-dishes").innerHTML = dishesHtml;
    document.getElementById("edit-order-total-value").textContent = total;

    for (let i = 0; i < deliveryTypeRadios.length; i++) {
        deliveryTypeRadios[i].removeEventListener("change", updateEditDeliveryTimeVisibility);
        deliveryTypeRadios[i].addEventListener("change", updateEditDeliveryTimeVisibility);
    }

    document.getElementById("edit-modal").style.display = "flex";
}

function updateEditDeliveryTimeVisibility() {
    let selectedType = document.querySelector('#edit-order-form input[name="delivery_type"]:checked').value;
    let deliveryTimeInput = document.getElementById("edit-delivery_time");
    let deliveryTimeLabel = document.querySelector('label[for="edit-delivery_time"]');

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

function showDeleteModal(orderId) {
    currentOrderId = orderId;
    document.getElementById("delete-modal").style.display = "flex";
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none";
    if (modalId === "edit-modal") {
        currentOrderId = null;
        document.getElementById("edit-order-form").reset();
    }
}

async function saveOrder() {
    if (!currentOrderId) return;

    let form = document.getElementById("edit-order-form");
    let formData = new FormData(form);

    let orderData = {
        full_name: formData.get("full_name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        delivery_address: formData.get("delivery_address"),
        delivery_type: formData.get("delivery_type"),
        comment: formData.get("comment") || "",
    };

    if (orderData.delivery_type === "by_time") {
        let deliveryTime = formData.get("delivery_time");
        if (!deliveryTime) {
            showNotification("Укажите время доставки.", "error");
            return;
        }
        let now = new Date();
        let [hours, minutes] = deliveryTime.split(":");
        let deliveryDate = new Date();
        deliveryDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        if (deliveryDate < now) {
            showNotification("Время доставки не может быть раньше текущего времени.", "error");
            return;
        }
        orderData.delivery_time = deliveryTime;
    }

    try {
        let url = `${API_URL}/orders/${currentOrderId}?api_key=${API_KEY}`;
        let response = await fetch(url, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(orderData),
        });

        if (!response.ok) {
            let errorData = await response.json().catch(() => ({ error: "Неизвестная ошибка" }));
            throw new Error(errorData.error || "Ошибка при сохранении заказа");
        }

        await response.json();
        showNotification("Заказ успешно изменён", "success");
        closeModal("edit-modal");
        await loadOrders(); // Обновление списка заказов
    } catch (error) {
        console.error("Ошибка при сохранении заказа:", error);
        showNotification(error.message || "Не удалось сохранить изменения", "error");
    }
}

async function confirmDelete() {
    if (!currentOrderId) return;

    try {
        let url = `${API_URL}/orders/${currentOrderId}?api_key=${API_KEY}`;
        let response = await fetch(url, {
            method: "DELETE",
        });

        if (!response.ok) {
            let errorData = await response.json().catch(() => ({ error: "Неизвестная ошибка" }));
            throw new Error(errorData.error || "Ошибка при удалении заказа");
        }

        await response.json();
        showNotification("Заказ успешно удалён", "success");
        closeModal("delete-modal");
        await loadOrders();
    } catch (error) {
        console.error("Ошибка при удалении заказа:", error);
        showNotification(error.message || "Не удалось удалить заказ", "error");
    }
}

function showNotification(message, type) {
    let notification = document.getElementById("notification");
    notification.textContent = message;
    notification.className = `notification notification-${type}`;
    notification.style.display = "block";

    setTimeout(() => {
        notification.style.display = "none";
    }, 3000);
}

window.onclick = function (event) {
    let modals = document.querySelectorAll(".modal");
    for (let i = 0; i < modals.length; i++) {
        if (event.target === modals[i]) {
            modals[i].style.display = "none";
            if (modals[i].id === "edit-modal") {
                currentOrderId = null;
                document.getElementById("edit-order-form").reset();
            }
        }
    }
};

document.addEventListener("DOMContentLoaded", async function () {
    await loadDishes();
    await loadOrders();
});
