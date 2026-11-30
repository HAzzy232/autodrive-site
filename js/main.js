const carsData = [
  {
    id: 1,
    title: "BMW X5 xDrive30d 2021",
    category: "crossover",
    priceUsd: 29800,
    mileage: "58 тис. км",
    fuel: "Дизель",
    engine: "3.0 л",
    transmission: "Автомат",
    drive: "Повний (xDrive)",
    color: "Синій металік",
    image: "img/bmw-x5.jpg",
    description: "Офіційне обслуговування, пневмопідвіска, камери кругового огляду 360°, LED-оптика та шкіряний салон."
  },
  {
    id: 2,
    title: "Mazda CX-5 2022",
    category: "crossover",
    priceUsd: 26400,
    mileage: "27 тис. км",
    fuel: "Бензин",
    engine: "2.5 л",
    transmission: "Автомат",
    drive: "Повний (AWD)",
    color: "Червоний (Soul Red)",
    image: "img/mazda-cx5.jpg",
    description: "Комплектація Touring, безключовий доступ, підігрів керма та сидінь, адаптивний круїз-контроль."
  },
  {
    id: 3,
    title: "Skoda Octavia A8 2021",
    category: "hatchback",
    priceUsd: 21500,
    mileage: "49 тис. км",
    fuel: "Дизель",
    engine: "2.0 л",
    transmission: "Робот",
    drive: "Передній",
    color: "Білий",
    image: "img/skoda-octavia.jpg",
    description: "Економічний турбодизель 2.0 TDI, цифрова панель приладів Virtual Cockpit, двозонний клімат-контроль."
  },
  {
    id: 4,
    title: "Toyota Camry 2022",
    category: "sedan",
    priceUsd: 24500,
    mileage: "32 тис. км",
    fuel: "Бензин",
    engine: "2.5 л",
    transmission: "Автомат",
    drive: "Передній",
    color: "Сріблястий",
    image: "img/toyota-camry.jpg",
    description: "Перевірений атмосферний двигун 2.5 л, 8-ступенева АКПП, пакет систем безпеки Toyota Safety Sense."
  },
  {
    id: 5,
    title: "Volkswagen ID.4 2023",
    category: "electric",
    priceUsd: 29800,
    mileage: "14 тис. км",
    fuel: "Електро",
    engine: "204 к.с.",
    transmission: "Автомат",
    drive: "Задній",
    color: "Білий перламутр",
    image: "img/vw-id4.jpg",
    description: "Батарея 84.8 кВт·год, запас ходу до 520 км, панорамний дах, тепловий насос та швидка зарядка CCS2."
  },
  {
    id: 6,
    title: "Audi A6 45 TFSI 2020",
    category: "sedan",
    priceUsd: 34200,
    mileage: "64 тис. км",
    fuel: "Бензин",
    engine: "2.0 л",
    transmission: "Робот",
    drive: "Повний (quattro)",
    color: "Сірий металік",
    image: "img/audi-a6.jpg",
    description: "Повний привід quattro, матричні фари HD Matrix LED, подвійний склопакет та навігація MMI Touch."
  }
];
let currentFilter = "all";
let currentCurrency = "USD";
let usdToUahRate = 41.5;
const carsGrid = document.getElementById("carsGrid");
const rateBadge = document.getElementById("rateBadge");
const filterButtons = document.querySelectorAll(".filter-btn");
const currencyButtons = document.querySelectorAll(".currency-btn");
const carModal = document.getElementById("carModal");
const modalBody = document.getElementById("modalBody");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalBackdrop = document.getElementById("modalBackdrop");
const burgerBtn = document.getElementById("burgerBtn");
const mainNav = document.getElementById("mainNav");
const bookingForm = document.getElementById("bookingForm");
const carSelect = document.getElementById("carSelect");
function formatPrice(priceUsd) {
  if (currentCurrency === "USD") {
    return "$" + priceUsd.toLocaleString("uk-UA");
  }
  const priceUah = Math.round(priceUsd * usdToUahRate);
  return priceUah.toLocaleString("uk-UA") + " ₴";
}
function renderCars() {
  const filteredCars = currentFilter === "all"
    ? carsData
    : carsData.filter((car) => car.category === currentFilter);
  carsGrid.innerHTML = filteredCars.map((car) => `
    <article class="car-card">
      <div class="car-card__img-wrap">
        <img src="${car.image}" alt="${car.title}" class="car-card__img">
      </div>
      <div class="car-card__body">
        <h3 class="car-card__title">${car.title}</h3>
        <p class="car-card__specs">${car.mileage} • ${car.fuel} • ${car.engine} • ${car.transmission}</p>
        <div class="car-card__footer">
          <span class="car-card__price">${formatPrice(car.priceUsd)}</span>
          <button type="button" class="btn btn--outline" data-car-id="${car.id}">Детальніше</button>
        </div>
      </div>
    </article>
  `).join("");
}
async function fetchNbuExchangeRate() {
  try {
    const response = await fetch("https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=USD&json");
    if (!response.ok) {
      throw new Error("Помилка відповіді API НБУ");
    }
    const data = await response.json();
    if (Array.isArray(data) && data.length > 0 && typeof data[0].rate === "number") {
      usdToUahRate = data[0].rate;
      rateBadge.textContent = `Курс НБУ: 1 $ = ${usdToUahRate.toFixed(2)} ₴`;
      renderCars();
    }
  } catch (error) {
    rateBadge.textContent = `Орієнтовний курс: 1 $ = ${usdToUahRate.toFixed(2)} ₴`;
  }
}
function openCarModal(carId) {
  const car = carsData.find((item) => item.id === Number(carId));
  if (!car) return;

  modalBody.innerHTML = `
    <img src="${car.image}" alt="${car.title}" class="modal__img">
    <h3 class="modal__title" id="modalTitle">${car.title}</h3>
    <p class="modal__price">${formatPrice(car.priceUsd)}</p>
    <div class="modal__specs">
      <div><strong>Пробіг:</strong> ${car.mileage}</div>
      <div><strong>Паливо:</strong> ${car.fuel}</div>
      <div><strong>Двигун:</strong> ${car.engine}</div>
      <div><strong>Коробка:</strong> ${car.transmission}</div>
      <div><strong>Привід:</strong> ${car.drive}</div>
      <div><strong>Колір:</strong> ${car.color}</div>
    </div>
    <p class="modal__desc">${car.description}</p>
    <button type="button" class="btn btn--primary" id="modalBookBtn" data-car-title="${car.title}">
      Записатися на тест-драйв
    </button>
  `;
  carModal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeCarModal() {
  carModal.hidden = true;
  document.body.style.overflow = "";
}
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");
    currentFilter = button.dataset.filter;
    renderCars();
  });
});
currencyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currencyButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");
    currentCurrency = button.dataset.currency;
    renderCars();
  });
});
carsGrid.addEventListener("click", (event) => {
  const detailsBtn = event.target.closest("[data-car-id]");
  if (detailsBtn) {
    openCarModal(detailsBtn.dataset.carId);
  }
});
modalBody.addEventListener("click", (event) => {
  const bookBtn = event.target.closest("#modalBookBtn");
  if (bookBtn) {
    carSelect.value = bookBtn.dataset.carTitle;
    closeCarModal();
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  }
});
modalCloseBtn.addEventListener("click", closeCarModal);
modalBackdrop.addEventListener("click", closeCarModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !carModal.hidden) {
    closeCarModal();
  }
});
burgerBtn.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  burgerBtn.setAttribute("aria-expanded", String(isOpen));
});
mainNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    mainNav.classList.remove("is-open");
    burgerBtn.setAttribute("aria-expanded", "false");
  }
});
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameInput = document.getElementById("clientName");
  const phoneInput = document.getElementById("clientPhone");
  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const formSuccess = document.getElementById("formSuccess");
  nameError.textContent = "";
  phoneError.textContent = "";
  formSuccess.textContent = "";
  let isValid = true;
  const trimmedName = nameInput.value.trim();
  const digitsOnly = phoneInput.value.replace(/\D/g, "");
  if (trimmedName.length < 2) {
    nameError.textContent = "Введіть ім'я (мінімум 2 символи).";
    isValid = false;
  }
  if (digitsOnly.length < 10) {
    phoneError.textContent = "Введіть коректний номер телефону (мінімум 10 цифр).";
    isValid = false;
  }
  if (isValid) {
    formSuccess.textContent = `Дякуємо, ${trimmedName}! Заявку на ${carSelect.value} прийнято. Менеджер зателефонує вам протягом 15 хвилин.`;
    nameInput.value = "";
    phoneInput.value = "";
  }
});
renderCars();
fetchNbuExchangeRate();