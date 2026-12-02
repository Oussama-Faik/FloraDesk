const cardscontainer = document.getElementById("cards-container");
const recherche = document.getElementById("recherche-input");
const filter = document.getElementById("select-filter");
const editform = document.getElementById("edit-form");
const ajouterbouton = document.getElementById("ajouter-bouton");
const ajouterformulaire = document.getElementById("ajouter-formulaire");
const enregistrerplant = document.getElementById("enregistrerplant");

let data;
async function getData() {
  const response = await fetch("data/plants.json");
  if (!response.ok) throw new Error("kayn problem");
  const test = await response.json();
  data = test.plants;
  diplayCards(data);
  console.log(data);
}
getData();

ajouterbouton.addEventListener("click", () => {
  ajouterformulaire.classList.remove("hidden");
  console.log("hiiii");
});

ajouterformulaire.addEventListener("submit", (e) => {
    console.log(111)
    e.preventDefault()
  const form = document.forms["ajouter-form"];
  let name = form.namePlant.value;
  let scientifiqueName = form.scientificname.value;
  let category = form.category.value;
  let exposition = form.exposition.value;
  let watering = form.watering.value;
  let quantity = form.quantity.value;
  let price = form.price.value;

  const newUser = {
    name,
    scientifiqueName,
    category,
    exposition,
    watering,
    quantity,
    price,
  };
  data.push(newUser);
  cardscontainer.innerHTML=""
  diplayCards(data)
});

enregistrerplant.addEventListener("click",()=>{
    console.log(101)
    ajouterformulaire.classList.add("hidden");
})

//* display cards
function diplayCards(array) {
  array.forEach((element) => {
    const article = document.createElement("article");
    article.className = "flex justify-center";
    cardscontainer.appendChild(article);
    const div = document.createElement("div");
    div.className =
      "border border-gray-200  w-full h-fit rounded-lg flex flex-col shadow-lg overflow-hidden";
    article.appendChild(div);
    const image = document.createElement("img");
    image.className = "h-50 w-50 object-cover w-full";
    image.src = `${element.image}`;

    const name = document.createElement("h2");
    name.className = "font-bold";
    name.textContent = `${element.name}`;

    const scientifiquename = document.createElement("span");
    scientifiquename.textContent = `scientifique name: ${element.scientificName}`;

    const category = document.createElement("span");
    category.textContent = `category: ${element.category}`;
    const exposition = document.createElement("span");
    exposition.textContent = `exposition: ${element.exposition}`;

    const watering = document.createElement("span");
    watering.textContent = `watering:${element.watering}`;

    const quantity = document.createElement("span");
    quantity.textContent = `quantity: ${element.quantity}`;
    const price = document.createElement("span");
    price.textContent = `${element.price}`;
    price.className = "text-green-600 font-semibold";
    const divboutons = document.createElement("div");
    const editbouton = document.createElement("button");
    editbouton.className = "bg-gray-200 rounded-lg";
    const editboutoncontent = document.createElement("span");
    editbouton.dataset.id = element.id;
    editboutoncontent.textContent = "✎";
    editbouton.appendChild(editboutoncontent);
    const deletebouton = document.createElement("button");
    deletebouton.dataset.id = element.id;
    const deleteboutoncontent = document.createElement("span");
    deleteboutoncontent.textContent = "🗑️";
    deletebouton.appendChild(deleteboutoncontent);
    deletebouton.className = "delete-btn bg-red-200 rounded-lg";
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
  });
}

//TODO: search
function searching() {
  recherche.addEventListener("input", () => {
    const searchResult = data.filter((element) =>
      element.name.toLowerCase().includes(recherche.value.toLowerCase()),
    );
    cardscontainer.innerHTML = "";
    diplayCards(searchResult);
  });
}
searching();
//TODO: filter
function filtering() {
  filter.addEventListener("change", () => {
    console.log(filter.value);
    if (filter.value == "filtrer") {
      cardscontainer.innerHTML = "";
      diplayCards(data);
    } else if (filter.value == "nomaz") {
      console.log("si");
      const filteraz = data.sort((a, z) => a.name.localeCompare(z.name));
      cardscontainer.innerHTML = "";
      diplayCards(filteraz);
    } else if (filter.value == "nomza") {
      const filterza = data.sort((z, a) => z - a);
      cardscontainer.innerHTML = "";
      diplayCards(filterza);
    } else if (filter.value == "prixcroissant") {
      const prixcroissant = data.sort((a, z) => a.prix - z.prix);
      cardscontainer.innerHTML = "";
      diplayCards(prixcroissant);
    } else if (filter.value == "prixdecroissant") {
      const prixdecroissant = data.sort((z, a) => z.prix - a.prix);
      cardscontainer.innerHTML = "";
      diplayCards(prixdecroissant);
    }
  });
}
filtering();

function Supprimer() {
  cardscontainer.addEventListener("click", (e) => {
    const deletebutton = e.target.closest(".delete-btn");
    console.log(deletebutton);
    if (deletebutton) {
      cardscontainer.innerHTML = "";
      const id = deletebutton.dataset.id;
      let array = data.filter((element) => element.id != id);
      data = array;
      diplayCards(array);
    }
  });
}

Supprimer();

function modifier() {
  editform.namePlant;
}
