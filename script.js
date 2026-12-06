const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const cardscontainer = document.getElementById("cards-container");
const recherche = document.getElementById("recherche-input");
const filter = document.getElementById("select-filter");
const ajouterbouton = document.getElementById("ajouter-bouton");
const ajouterformulaire = document.getElementById("ajouter-formulaire");
const form = document.forms["ajouter-form"];
const divEditForm = document.getElementById("edit-form-container");
const editFormContainer = document.forms["editing-forms"];
const modifierPlant = document.getElementById("modifier-plant");

let data = [];

let editedItem;

// ================== GET DATA ====================

async function getData() {
  loading.classList.remove("hidden");
  try {
    const response = await fetch("data/plants.json");

    if (!response.ok) {
      throw new Error("Il y a un problème");
    }

    const responseData = await response.json();

    data = responseData.plants;
    diplayCards(data);
    updateStats();
  } catch (error) {
    errorMessage.textContent =
      "Un problème est survenu lors du chargement des plantes.";
    errorMessage.classList.remove("hidden");
  } finally {
    loading.classList.add("hidden");
  }
}
getData();
// ================ OPEN FORM ================

ajouterbouton.addEventListener("click", () => {
  ajouterformulaire.classList.remove("hidden");
});

// ============= ADD PLANT ================

function ajouter(newUser) {
  data.unshift(newUser);

  diplayCards(data);

  ajouterformulaire.classList.add("hidden");
  form.reset();
  updateStats();
}

// ============== UPDATE STATS ===================

function updateStats() {
  const nombreDeReference = document.getElementById("reference");
  const quantiteEnstoque = document.getElementById("quantite");
  const valeurFinanciere = document.getElementById("finance");

  nombreDeReference.textContent = data.length;

  quantiteEnstoque.textContent = data.reduce(
    (acc, next) => acc + Number(next.quantity),
    0,
  );

  valeurFinanciere.textContent = data.reduce(
    (acc, next) => acc + Number(next.quantity) * Number(next.price),
    0,
  );
}

// ============== DISPLAY CARDS ============

function diplayCards(array) {
  cardscontainer.innerHTML = "";

  array.forEach((element) => {
    const article = document.createElement("article");
    article.className = "flex justify-center";

    const div = document.createElement("div");
    div.className =
      "border border-gray-200 w-full h-fit rounded-lg flex flex-col shadow-lg overflow-hidden";
    if (element.quantity <= 5) {
      const divBadge = document.createElement("div");
      divBadge.textContent = "Stock critique";
      divBadge.className =
        "bg-red-100 text-red-600 text-sm font-semibold px-3 py-2 w-full";
      div.append(divBadge);
    }

    const image = document.createElement("img");
    image.className = "h-50 w-full object-cover";
    image.src = element.image;

    const name = document.createElement("h2");
    name.className = "font-bold";
    name.textContent = element.name;

    const scientifiquename = document.createElement("span");
    scientifiquename.textContent = `scientifique name: ${element.scientificName}`;

    const category = document.createElement("span");
    category.textContent = `category: ${element.category}`;

    const exposition = document.createElement("span");
    exposition.textContent = `exposition: ${element.exposition}`;

    const watering = document.createElement("span");
    watering.textContent = `watering: ${element.watering}`;

    const quantity = document.createElement("span");
    quantity.textContent = `quantity: ${element.quantity}`;

    const price = document.createElement("span");
    price.textContent = element.price;
    price.className = "text-green-600 font-semibold";

    const divboutons = document.createElement("div");

    const editbouton = document.createElement("button");
    editbouton.className = "edit-btn bg-gray-200 rounded-lg";
    editbouton.dataset.id = element.id;

    const editboutoncontent = document.createElement("span");
    editboutoncontent.textContent = "✎";
    editbouton.appendChild(editboutoncontent);

    const deletebouton = document.createElement("button");
    deletebouton.dataset.id = element.id;
    deletebouton.className = "delete-btn bg-red-200 rounded-lg";

    const deleteboutoncontent = document.createElement("span");
    deleteboutoncontent.textContent = "🗑️";
    deletebouton.appendChild(deleteboutoncontent);

    divboutons.append(editbouton, deletebouton);

    div.append(
      image,
      name,
      scientifiquename,
      category,
      exposition,
      quantity,
      watering,
      price,
      divboutons,
    );

    article.appendChild(div);
    cardscontainer.appendChild(article);
  });
}

// ================= SEARCH ==================

function searching() {
  recherche.addEventListener("input", () => {
    const searchResult = data.filter((element) =>
      element.name
        .toLowerCase()
        .includes(
          recherche.value.toLowerCase() ||
            element.scientificName
              .toLowerCase()
              .includes(recherche.value.toLowerCase()),
        ),
    );

    diplayCards(searchResult);
  });
}

searching();

// =============== FILTER =================

function filtering() {
  filter.addEventListener("change", () => {
    let filteredData = [...data];

    if (filter.value == "filtrer") {
      diplayCards(filteredData);
    } else if (filter.value == "nomaz") {
      const filteraz = filteredData.sort((a, b) =>
        a.name.localeCompare(b.name),
      );

      diplayCards(filteraz);
    } else if (filter.value == "nomza") {
      const filterza = filteredData.sort((a, b) =>
        b.name.localeCompare(a.name),
      );

      diplayCards(filterza);
    } else if (filter.value == "prixcroissant") {
      const prixcroissant = filteredData.sort(
        (a, b) => Number(a.price) - Number(b.price),
      );

      diplayCards(prixcroissant);
    } else if (filter.value == "prixdecroissant") {
      const prixdecroissant = filteredData.sort(
        (a, b) => Number(b.price) - Number(a.price),
      );

      diplayCards(prixdecroissant);
    } else if (filter.value == "planteornementale") {
      const plantOrmentale = filteredData.filter(
        (element) => element.category == "Plante ornementale",
      );

      diplayCards(plantOrmentale);
    } else if (filter.value == "plantedinterieur") {
      const plantDinterieur = filteredData.filter(
        (element) => element.category == "Plante d'intérieur",
      );

      diplayCards(plantDinterieur);
    } else if (filter.value == "aromatique") {
      const plantAromatique = filteredData.filter(
        (element) => element.category == "Aromatique",
      );

      diplayCards(plantAromatique);
    } else if (filter.value == "arbrefruitier") {
      const arbreFruitier = filteredData.filter(
        (element) => element.category == "Arbre fruitier",
      );

      diplayCards(arbreFruitier);
    } else if (filter.value == "succulente") {
      const succulente = filteredData.filter(
        (element) => element.category == "Succulente",
      );

      diplayCards(succulente);
    } else if (filter.value == "quantiteenstoquecroissant") {
      const quantiteenstoquecroissant = filteredData.sort(
        (a, b) => a.quantity - b.quantity,
      );

      diplayCards(quantiteenstoquecroissant);
    } else if (filter.value == "quantiteenstoquedecroissant") {
      const quantiteenstoquedecroissant = filteredData.sort(
        (a, b) => b.quantity - a.quantity,
      );

      diplayCards(quantiteenstoquedecroissant);
    }
  });
}

filtering();

// ============== DELETE ================

function Supprimer() {
  cardscontainer.addEventListener("click", (e) => {
    const deletebutton = e.target.closest(".delete-btn");

    if (deletebutton) {
      const id = deletebutton.dataset.id;

      data = data.filter((element) => element.id != id);

      diplayCards(data);
      updateStats();
    }
  });
}

Supprimer();

// ================ EDIT =================

cardscontainer.addEventListener("click", (e) => {
  const editing = e.target.closest(".edit-btn");

  if (editing) {
    const id = editing.dataset.id;

    editedItem = data.find((element) => element.id == id);

    divEditForm.classList.remove("hidden");

    editFormContainer.namePlant.value = editedItem.name;
    editFormContainer.scientificname.value = editedItem.scientificName;
    editFormContainer.category.value = editedItem.category;
    editFormContainer.exposition.value = editedItem.exposition;
    editFormContainer.watering.value = editedItem.watering;
    editFormContainer.quantity.value = editedItem.quantity;
    editFormContainer.price.value = editedItem.price;
  }
});

// ============== UPDATE PLANT ================

modifierPlant.addEventListener("click", (e) => {
  e.preventDefault();

  const newObjet = {
    name: editFormContainer.namePlant.value,
    scientificName: editFormContainer.scientificname.value,
    category: editFormContainer.category.value,
    exposition: editFormContainer.exposition.value,
    watering: editFormContainer.watering.value,
    quantity: editFormContainer.quantity.value,
    price: editFormContainer.price.value,
  };

  const originalObjet = data.find((element) => element.id == editedItem.id);

  originalObjet.name = newObjet.name;
  originalObjet.scientificName = newObjet.scientificName;
  originalObjet.category = newObjet.category;
  originalObjet.exposition = newObjet.exposition;
  originalObjet.watering = newObjet.watering;
  originalObjet.quantity = newObjet.quantity;
  originalObjet.price = newObjet.price;

  divEditForm.classList.add("hidden");

  diplayCards(data);
  updateStats();
});

// ================== FORM VALIDATION ================

function formValidation() {
  const nameRegex = /^[A-Za-zÀ-ÿ\s]{3,30}$/;
  const scientifiqueNameRegex = /^[A-Za-zÀ-ÿ\s]{3,50}$/;
  const categoryRegex = /^(?!\s*$).+/;
  const expositionRegex = /^(?!\s*$).+/;
  const wateringRegex = /^(?!\s*$).+/;
  const quantityRegex = /^[1-9]\d*$/;
  const priceRegex = /^\d+(\.\d{1,2})?$/;

  let name = form.namePlant.value;
  let scientifiqueName = form.scientificname.value;
  let category = form.category.value;
  let exposition = form.exposition.value;
  let watering = form.watering.value;
  let quantity = form.quantity.value;
  let price = form.price.value;

  if (
    nameRegex.test(name) &&
    scientifiqueNameRegex.test(scientifiqueName) &&
    categoryRegex.test(category) &&
    expositionRegex.test(exposition) &&
    wateringRegex.test(watering) &&
    quantityRegex.test(quantity) &&
    priceRegex.test(price)
  ) {
    const newUser = {
      id: Date.now(),
      name,
      scientificName: scientifiqueName,
      category,
      exposition,
      watering,
      quantity,
      price,
      image: "",
    };

    ajouter(newUser);
  }
}

//  ================= SUBMIT FORM ==================

form.addEventListener("submit", (e) => {
  e.preventDefault();

  formValidation();
});

// ============ WEATHER =============
const weatherInput = document.getElementById("wehater-input");
const weatherBouton = document.getElementById("weather-bouton");
function getCity() {
  let ville;
  weatherBouton.addEventListener("click", () => {
    ville = weatherInput.value;
    let url = `https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=en&format=json`;
    console.log(url);
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        let request = data.results;
        console.log(request);
        getWeather(request[0].latitude, request[0].longitude);
      });
  });
}
getCity();

function getWeather(latitude, longitude) {
  console.log(latitude, longitude);
  const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,rain`;
  fetch(forecastUrl)
    .then((response) => response.json())
    .then((data) => {
      let forecast = data.current;
      displayWeather(forecast);
    });
}
function displayWeather(forecast) {
  const degree = document.getElementById("degree");
  degree.textContent = forecast.temperature_2m;
  const weatherTime = document.getElementById("weather-time");
  weatherTime.textContent = forecast.time.replace("T", " ");
  const precipations = document.getElementById("rain");
  const laPrecipation = document.getElementById("precipations");
  laPrecipation.classList.remove("hidden");
  precipations.textContent = forecast.rain;
  const leVent = document.getElementById("vent");
  const vitesseDuVent = document.getElementById("la-vitesse-du-vent");
  vitesseDuVent.classList.remove("hidden");
  leVent.textContent = forecast.wind_speed_10m;
}
