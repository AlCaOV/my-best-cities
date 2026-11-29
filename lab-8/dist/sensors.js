"use strict";
const API_URL = "https://6ad50a0048476c0785d9635e.mockapi.io/api/v1/sensors";
function showMessage(container, text) {
    const message = document.createElement("p");
    message.className = "sensor-list__message";
    message.textContent = text;
    container.replaceChildren(message);
}
function createSensorCard(sensor) {
    const card = document.createElement("article");
    card.classList.add("sensor-card", `sensor-card--${sensor.status}`);
    const title = document.createElement("h3");
    title.className = "sensor-card__title";
    title.textContent = sensor.name;
    const district = document.createElement("p");
    district.textContent = `Район: ${sensor.district}`;
    const level = document.createElement("p");
    level.className = "sensor-card__level";
    level.textContent = `Рівень шуму: ${sensor.noiseLevel} дБ`;
    const status = document.createElement("p");
    status.className = "sensor-card__status";
    status.textContent = `Статус: ${sensor.status}`;
    card.append(title, district, level, status);
    return card;
}
function renderSensors(sensors) {
    const container = document.querySelector("#sensors");
    if (!container) {
        return;
    }
    container.innerHTML = "";
    if (sensors.length === 0) {
        showMessage(container, "Сенсорів поки немає.");
        return;
    }
    sensors.forEach((sensor) => {
        container.appendChild(createSensorCard(sensor));
    });
}
async function loadSensors() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Не вдалося завантажити сенсори");
        }
        const sensors = await response.json();
        renderSensors(sensors);
    }
    catch (error) {
        console.error("Помилка:", error);
        const container = document.querySelector("#sensors");
        if (container) {
            showMessage(container, "Не вдалося завантажити дані.");
        }
    }
}
loadSensors();
