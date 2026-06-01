const templateGames = document.getElementById("template-games").content;
const templateFiltro = document.getElementById("template-filtros").content;
const containerGames = document.querySelector(".container-games");
const containerFiltros = document.querySelector(".container-filtros");
const formFind = document.getElementById("formFind");

const fragment = document.createDocumentFragment();

let arrayGames;
let currentGames;
let currentPage = 1;
let perPage = 6;
let totalPage;

const buttonsCategories = [
  {
    id: 1,
    name: "mmorpg",
    category: "mmorpg",
  },
  {
    id: 2,
    name: "Disparo",
    category: "shooter",
  },
  {
    id: 3,
    name: "Estrategia",
    category: "strategy",
  },
  {
    id: 4,
    name: "moba",
    category: "moba",
  },
  {
    id: 5,
    name: "carreras",
    category: "racing",
  },
  {
    id: 6,
    name: "Deporte",
    category: "sports",
  },
  {
    id: 7,
    name: "Social",
    category: "social",
  },
  {
    id: 8,
    name: "Sandbox",
    category: "sandbox",
  },
  {
    id: 9,
    name: "Mundo abierto",
    category: "open-world",
  },
  {
    id: 10,
    name: "Survival",
    category: "survival",
  },
  {
    id: 11,
    name: "Pvp",
    category: "pvp",
  },
  {
    id: 12,
    name: "Pve",
    category: "pve",
  },
  {
    id: 13,
    name: "Pixel",
    category: "pixel",
  },
  {
    id: 14,
    name: "Voxel",
    category: "voxel",
  },
  {
    id: 15,
    name: "Zombie",
    category: "zombie",
  },
  {
    id: 16,
    name: "Por turnos",
    category: "turn-based",
  },
  {
    id: 17,
    name: "Primera persona",
    category: "first-person",
  },
  {
    id: 18,
    name: "Tercera persona",
    category: "third-Person",
  },
  {
    id: 19,
    name: "Top Down",
    category: "top-down",
  },
  {
    id: 20,
    name: "Guerra",
    category: "tank",
  },
  {
    id: 21,
    name: "Espacio",
    category: "space",
  },
  {
    id: 22,
    name: "Navegacion",
    category: "sailing",
  },
  {
    id: 23,
    name: "Desplazamiento lateral",
    category: "side-scroller",
  },
  {
    id: 24,
    name: "Superheroe",
    category: "superhero",
  },
  {
    id: 25,
    name: "Muerte permanente",
    category: "permadeath",
  },
  {
    id: 26,
    name: "Card",
    category: "card",
  },
  {
    id: 27,
    name: "Battle Royale",
    category: "battle-royale",
  },
  {
    id: 28,
    name: "Mmo",
    category: "mmo",
  },
  {
    id: 29,
    name: "Mmorfps",
    category: "mmofps",
  },
  {
    id: 30,
    name: "MMorps",
    category: "mmotps",
  },
  {
    id: 31,
    name: "3d",
    category: "3d",
  },
  {
    id: 32,
    name: "2d",
    category: "2d",
  },
  {
    id: 33,
    name: "Anime",
    category: "anime",
  },
  {
    id: 34,
    name: "Fantasia",
    category: "fantasy",
  },
  {
    id: 35,
    name: "Ciencia Ficion",
    category: "sci-fi",
  },
  {
    id: 36,
    name: "Lucha",
    category: "fighting",
  },
  {
    id: 37,
    name: "Accion Rpg",
    category: "action-rpg",
  },
  {
    id: 38,
    name: "Accion",
    category: "action",
  },
  {
    id: 39,
    name: "Militar",
    category: "military",
  },
  {
    id: 40,
    name: "Artes marciales",
    category: "martial-arts",
  },
  {
    id: 41,
    name: "Vuelo",
    category: "flight",
  },
  {
    id: 42,
    name: "Low Spec",
    category: "low-spec",
  },
  {
    id: 43,
    name: "Tower Defense",
    category: "tower-defense",
  },
  {
    id: 44,
    name: "Terror",
    category: "horror",
  },
  {
    id: 45,
    name: "MMorts",
    category: "mmorts",
  },
  {
    id: 46,
    name: "Todo",
    category: "all",
  },
];

document.addEventListener("DOMContentLoaded", (e) => {
  getApiGames("https://www.freetogame.com/api/games");

  renderBotones();
});

document.addEventListener("click", (e) => {
  if (e.target.id === "botonfiltro") {
    const valueDataset = e.target.dataset.id;

    if (valueDataset === "all") {
      currentGames = arrayGames;
      let nuevamenteCurrenPage = 1;
      pagination(currentGames, nuevamenteCurrenPage);
    } else {
      filtroCategory(valueDataset);
    }
  }
});

const filtroCategory = async (value) => {
  try {
    const res = await fetch(
      `https://www.freetogame.com/api/games?category=${value}`,
    );
    const data = await res.json();

    currentGames = data;

    let nuevamenteCurrenPage = 1;

    pagination(currentGames, nuevamenteCurrenPage);
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};

const renderBotones = () => {
  containerFiltros.textContent = "";

  buttonsCategories.forEach((item) => {
    const clone = templateFiltro.cloneNode(true);
    const button = clone.querySelector(".btn-filter");
    button.textContent = item.name;
    button.dataset.id = item.category;
    button.id = "botonfiltro";
    fragment.appendChild(button);
  });
  containerFiltros.appendChild(fragment);
};

formFind.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(formFind);
  const [title] = [...formData.values()];

  findGame(arrayGames, title);
});

document.addEventListener("click", (e) => {
  if (e.target.matches(".left")) {
    left();
  }

  if (e.target.matches(".right")) {
    right();
  }
});

const getApiGames = async (url) => {
  try {
    const res = await fetch(url);
    const data = await res.json();
    arrayGames = data;
    currentGames = data;
    totalPage = data.length;

    pagination(currentGames, currentPage);
  } catch (error) {
    console.log(error);
  }
};

const pagination = (array, current) => {
  const start = (currentPage - 1) * perPage;
  const end = start + perPage;

  const sliceArray = array.slice(start, end);
  renderGames(sliceArray);
};

const right = () => {
  const totalPage = Math.ceil(currentGames.length / perPage);
  if (currentPage < totalPage) {
    currentPage++;
  }

  pagination(currentGames, currentPage);
};

const left = () => {
  if (currentPage > 1) {
    currentPage--;
  }

  pagination(currentGames, currentPage);
};

const findGame = (array, busqueda) => {
  const newRegex = new RegExp(busqueda, "i");
  const resultado = array.filter((item) => newRegex.test(item.title));
  renderGames(resultado);
};

const renderGames = (arrayGames) => {
  containerGames.textContent = "";

  arrayGames.forEach((item) => {
    const clone = templateGames.cloneNode(true);
    const card = clone.querySelector(".card-games");
    card.querySelector(".div-image img").src = item.thumbnail;
    card.querySelector(".card-body a").href = item.game_url;
    card.querySelector(".div-image img").name = item.title;
    card.id = item.id;
    card.querySelector(".detalles").href = `detalles.html?id=${item.id}`;
    card.querySelector(".card-body h2").textContent = item.title;
    card.querySelector(".card-caracteristicas div .genero").textContent =
      item.genre;
    card.querySelector(".card-caracteristicas div .plataforma").textContent =
      item.platform;

    fragment.appendChild(card);
  });

  containerGames.appendChild(fragment);
};
