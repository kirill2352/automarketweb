const brandFilter = document.getElementById("brandFilter");
const typeFilter = document.getElementById("typeFilter");
const priceFilter = document.getElementById("priceFilter");
const textFilter = document.getElementById("textFilter");
const sortFilter = document.getElementById("sortFilter");
const carGrid = document.getElementById("carGrid");
const cards = [...document.querySelectorAll(".car-card")];
const emptyState = document.getElementById("emptyState");
const resultsCount = document.getElementById("resultsCount");

const carDetails = {
  bmw: {
    title: "BMW 320i",
    year: "2019",
    price: "$22 500",
    fuel: "Бензин",
    gearbox: "Автоматична",
    body: "Седан",
    mileage: "48 000 км",
    drive: "Задній",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/BMW_3_Series_(G20).jpg?width=1400",
    description: "BMW 3 Series — седан середнього класу. У цій демонстраційній картці наведено умовні характеристики автомобіля."
  },
  audi: {
    title: "Audi Q5",
    year: "2021",
    price: "$31 900",
    fuel: "Дизель",
    gearbox: "Автоматична",
    body: "Позашляховик",
    mileage: "36 000 км",
    drive: "Повний",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Audi_Q5_Quattro.jpg?width=1400",
    description: "Audi Q5 — кросовер із системою повного приводу. Дані в картці використовуються для демонстрації каталогу."
  },
  toyota: {
    title: "Toyota Camry",
    year: "2016",
    price: "$15 400",
    fuel: "Бензин",
    gearbox: "Автоматична",
    body: "Седан",
    mileage: "89 000 км",
    drive: "Передній",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/2016_Toyota_Camry_(XV50)_2.0G_D-4S_sedan_(2017-11-28)_01.jpg?width=1400",
    description: "Toyota Camry — практичний седан для щоденних поїздок. Рік, пробіг та ціна тут є умовними даними."
  },
  volkswagen: {
    title: "Volkswagen Golf",
    year: "2016",
    price: "$13 900",
    fuel: "Дизель",
    gearbox: "Механічна",
    body: "Хетчбек",
    mileage: "72 000 км",
    drive: "Передній",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/VW_Golf_VII.jpg?width=1400",
    description: "Volkswagen Golf — компактний хетчбек. Картка показує приклад того, як можна представити оголошення на сайті."
  }
};

function normalize(value) {
  return value.trim().toLocaleLowerCase("uk");
}

function filterCars() {
  const query = normalize(textFilter.value);
  const brand = brandFilter.value;
  const type = typeFilter.value;
  const maxPrice = priceFilter.value;
  let visibleCards = [];

  cards.forEach((card) => {
    const matchesText = !query || normalize(card.textContent).includes(query);
    const matchesBrand = brand === "all" || card.dataset.brand === brand;
    const matchesType = type === "all" || card.dataset.type === type;
    const matchesPrice = maxPrice === "all" || Number(card.dataset.price) <= Number(maxPrice);
    const isVisible = matchesText && matchesBrand && matchesType && matchesPrice;

    card.hidden = !isVisible;
    if (isVisible) visibleCards.push(card);
  });

  sortCards(visibleCards);
  emptyState.hidden = visibleCards.length !== 0;
  resultsCount.textContent = `Знайдено автомобілів: ${visibleCards.length}`;
}

function sortCards(visibleCards) {
  const sortMode = sortFilter.value;
  const sorted = [...visibleCards];

  if (sortMode === "price-asc") {
    sorted.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
  } else if (sortMode === "price-desc") {
    sorted.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
  } else if (sortMode === "year-desc") {
    sorted.sort((a, b) => Number(b.dataset.year) - Number(a.dataset.year));
  }

  sorted.forEach((card) => carGrid.appendChild(card));
}

function resetFilters() {
  textFilter.value = "";
  brandFilter.value = "all";
  typeFilter.value = "all";
  priceFilter.value = "all";
  sortFilter.value = "default";
  filterCars();
}

[brandFilter, typeFilter, priceFilter, sortFilter].forEach((control) => {
  control.addEventListener("change", filterCars);
});
textFilter.addEventListener("input", filterCars);
document.getElementById("resetFilters").addEventListener("click", resetFilters);
document.getElementById("emptyReset").addEventListener("click", resetFilters);

const dialog = document.getElementById("carDialog");
const dialogContent = document.getElementById("dialogContent");

document.querySelectorAll(".details-button").forEach((button) => {
  button.addEventListener("click", () => {
    const car = carDetails[button.dataset.car];
    if (!car) return;

    dialogContent.innerHTML = `
      <img src="${car.image}" alt="${car.title}">
      <p class="eyebrow">ІНФОРМАЦІЯ ПРО АВТОМОБІЛЬ</p>
      <h2 id="dialogTitle">${car.title}</h2>
      <p>${car.description}</p>
      <div class="dialog-specs">
        <div><small>Рік випуску</small><strong>${car.year}</strong></div>
        <div><small>Ціна (умовна)</small><strong>${car.price}</strong></div>
        <div><small>Пальне</small><strong>${car.fuel}</strong></div>
        <div><small>Коробка передач</small><strong>${car.gearbox}</strong></div>
        <div><small>Пробіг (умовний)</small><strong>${car.mileage}</strong></div>
        <div><small>Тип кузова</small><strong>${car.body}</strong></div>
        <div><small>Привід</small><strong>${car.drive}</strong></div>
      </div>
      <p class="disclaimer">Це демонстраційна пропозиція. Автомобіль не виставлений на реальний продаж.</p>
    `;
    dialog.showModal();
  });
});

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const favoritesKey = "automarket-favorites";
let favorites = [];
try {
  favorites = JSON.parse(localStorage.getItem(favoritesKey) || "[]");
} catch {
  favorites = [];
}

function updateFavoriteButtons() {
  document.querySelectorAll(".favorite-button").forEach((button, index) => {
    const id = button.closest(".car-card")?.dataset.brand;
    const active = favorites.includes(id);
    button.setAttribute("aria-pressed", String(active));
    button.textContent = active ? "♥" : "♡";
  });
}

document.querySelectorAll(".favorite-button").forEach((button, index) => {
  button.addEventListener("click", () => {
    const id = button.closest(".car-card").dataset.brand;
    favorites = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];

    localStorage.setItem(favoritesKey, JSON.stringify(favorites));
    updateFavoriteButtons();
  });
});
updateFavoriteButtons();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

filterCars();
