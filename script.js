const cardscontainer = document.getElementById("cards-container");
const recherche = document.getElementById("recherche-input");
const filter = document.getElementById("select-filter");
const editform = document.getElementById("edit-form");
const ajouterbouton = document.getElementById("ajouter-bouton");
const ajouterformulaire = document.getElementById("ajouter-formulaire");
const enregistrerplant = document.getElementById("enregistrerplant");
const form = document.forms["ajouter-form"];
const divEditForm = document.getElementById("edit-form-container");
const editFormContainer = document.forms["editing-forms"];
const modifierPlant = document.getElementById("modifier-plant");
console.log(editFormContainer);
let data = [];

// GET DATA

async function getData() {
  const response = await fetch("data/plants.json");

  if (!response.ok) throw new Error("kayn problem");

  const test = await response.json();

  data = test.plants;

  diplayCards(data);
  console.log(data);
}

getData();

//  OPEN FORM

ajouterbouton.addEventListener("click", () => {
  ajouterformulaire.classList.remove("hidden");
});

//ADD PLANT

function ajouter(newUser) {
  data.unshift(newUser);

  cardscontainer.innerHTML = "";
  diplayCards(data);

  ajouterformulaire.classList.add("hidden");
  form.reset();
}

//DISPLAY CARDS

function diplayCards(array) {
  cardscontainer.innerHTML = "";

  array.forEach((element) => {
    const article = document.createElement("article");
    article.className = "flex justify-center";
    const div = document.createElement("div");
    div.className =
      "border border-gray-200 w-full h-fit rounded-lg flex flex-col shadow-lg overflow-hidden";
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
    price.textContent = `${element.price}`;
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

// *SEARCH

function searching() {
  recherche.addEventListener("input", () => {
    const searchResult = data.filter((element) =>
      element.name.toLowerCase().includes(recherche.value.toLowerCase()),
    );
    diplayCards(searchResult);
  });
}

searching();

//!FILTER

function filtering() {
  filter.addEventListener("change", () => {
    let filteredData = [...data];
    if (filter.value == "filtrer") {
      diplayCards(filteredData);
    } else if (filter.value == "nomaz") {
      const filteraz = filteredData.sort((a, z) =>
        a.name.localeCompare(z.name),
      );
      cardscontainer.innerHTML = "";
      diplayCards(filteraz);
    } else if (filter.value == "nomza") {
      const filterza = filteredData.sort((a, z) =>
        z.name.localeCompare(a.name),
      );
      cardscontainer.innerHTML = "";
      diplayCards(filterza);
    } else if (filter.value == "prixcroissant") {
      const prixcroissant = filteredData.sort(
        (a, z) => Number(a.price) - Number(z.price),
      );
      cardscontainer.innerHTML = "";
      diplayCards(prixcroissant);
    } else if (filter.value == "prixdecroissant") {
      const prixdecroissant = filteredData.sort(
        (a, z) => Number(z.price) - Number(a.price),
      );
      cardscontainer.innerHTML = "";
      diplayCards(prixdecroissant);
    } else if (filter.value == "planteornementale") {
      const plantOrmentale = filteredData.filter(
        (element) => element.category == "Plante ornementale",
      );
      cardscontainer.innerHTML = "";
      diplayCards(plantOrmentale);
    } else if (filter.value == "plantedinterieur") {
      const plantDinterieur = filteredData.filter(
        (element) => element.category == "Plante d'intérieur",
      );
      cardscontainer.innerHTML = "";
      diplayCards(plantDinterieur);
    } else if (filter.value == "aromatique") {
      const plantAromatique = filteredData.filter(
        (element) => element.category == "Aromatique",
      );
      cardscontainer.innerHTML = "";
      diplayCards(plantAromatique);
    } else if (filter.value == "arbrefruitier") {
      const arbreFruitier = filteredData.filter(
        (element) => element.category == "Arbre fruitier",
      );
      cardscontainer.innerHTML = "";
      diplayCards(arbreFruitier);
    } else if (filter.value == "succulente") {
      const succulente = filteredData.filter(
        (element) => element.category == "Succulente",
      );
      cardscontainer.innerHTML = "";
      diplayCards(succulente);
    }
    else if (filter.value == "quantiteenstoquecroissant") {
      const quantiteenstoquecroissant = filteredData.sort((a, b) => a.quantity - b.quantity);
      cardscontainer.innerHTML = "";
      diplayCards(quantiteenstoquecroissant);
    }
    else if (filter.value == "quantiteenstoquedecroissant") {
      const quantiteenstoquedecroissant = filteredData.sort((a, b) => b.quantity - a.quantity);
      cardscontainer.innerHTML = "";
      diplayCards(quantiteenstoquedecroissant);
    }
  });
}

filtering();

//!DELETE

function Supprimer() {
  cardscontainer.addEventListener("click", (e) => {
    const deletebutton = e.target.closest(".delete-btn");

    if (deletebutton) {
      const id = deletebutton.dataset.id;

      data = data.filter((element) => element.id != id);

      diplayCards(data);
    }
  });
}

Supprimer();

//!EDIT

let editedItem;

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
  console.log(55555555555555);
  const originalObjet = data.find((element) => element.id == editedItem.id);
  console.log("002211");
  originalObjet.name = newObjet.name;
  originalObjet.scientificName = newObjet.scientificName;
  originalObjet.category = newObjet.category;
  originalObjet.exposition = newObjet.exposition;
  originalObjet.watering = newObjet.watering;
  originalObjet.quantity = newObjet.quantity;
  originalObjet.price = newObjet.price;
  cardscontainer.innerHTML = "";
  divEditForm.classList.add("hidden");
  diplayCards(data);
});
//!FORM VALIDATION

function formValidation() {
  const regexPattern = /^(?!\s*$).+/;

  let name = form.namePlant.value;
  let scientifiqueName = form.scientificname.value;
  let category = form.category.value;
  let exposition = form.exposition.value;
  let watering = form.watering.value;
  let quantity = form.quantity.value;
  let price = form.price.value;

  if (
    regexPattern.test(name) &&
    regexPattern.test(scientifiqueName) &&
    regexPattern.test(category) &&
    regexPattern.test(exposition) &&
    regexPattern.test(watering) &&
    regexPattern.test(quantity) &&
    regexPattern.test(price)
  ) {
    const newUser = {
      name,
      scientificName: scientifiqueName,
      category,
      exposition,
      watering,
      quantity,
      price,
      image: "",
    };
    console.log(newUser);
    ajouter(newUser);
    console.log(data);
  } else {
    console.log("3mer kolchi");
  }
}

//  SUBMIT FORM

form.addEventListener("submit", (e) => {
  e.preventDefault();
  formValidation();
});
