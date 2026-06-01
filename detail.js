const templateDetail = document.getElementById("templateDetail").content;
const containerDetail = document.querySelector(".container");
const param = new URLSearchParams(window.location.search);
const gameId = param.get("id");

document.addEventListener("DOMContentLoaded", (e) => {
  apiDetaild(gameId);
});

const apiDetaild = async (id) => {
  try {
    const res = await fetch(`https://www.freetogame.com/api/game?id=${id}`);
    const data = await res.json();

    renderDetailGame(data);
  } catch (error) {
    console.log(error);
  }
};

const crearElementoParrafo = (container) => {
  const p = document.createElement("p");
  p.textContent = "No hay datos";
  p.classList.add("requerimientosParrafo");
  container.appendChild(p);
};

const renderDetailGame = (obj) => {
  const clone = templateDetail.cloneNode(true);
  const estructura = clone.querySelector(".estructura");
  estructura.querySelector(".hero img").src = obj.thumbnail;
  estructura.querySelector(".hero img").name = obj.title;
  estructura.querySelector(".game-info h1").textContent = obj.title;
  estructura.querySelector(".game-info .description").textContent =
    obj.description;
  estructura.querySelector(".game-info a").href = obj.game_url;
  estructura.querySelector(".genero").textContent = obj.genre;
  estructura.querySelector(".plataforma").textContent = obj.platform;
  estructura.querySelector(".publicador").textContent = obj.publisher;
  estructura.querySelector(".lanzamiento").textContent = obj.release_date;
  const containerSo = estructura.querySelector(".coso");
  const containerProcesador = estructura.querySelector(".coprocesador");
  const containerMemoria = estructura.querySelector(".comemoria");
  const containerGraficos = estructura.querySelector(".cograficos");
  const containerAlmacenaniento = estructura.querySelector(".coalmacenamiento");
  const containerGallery = estructura.querySelector(".gallery-grid");

  if (obj.hasOwnProperty("minimum_system_requirements")) {
    if (obj.minimum_system_requirements.os === null) {
      crearElementoParrafo(containerSo);
    } else {
      estructura.querySelector(".so").textContent =
        obj.minimum_system_requirements.os;
    }
  } else {
    crearElementoParrafo(containerSo);
  }

  if (obj.hasOwnProperty("minimum_system_requirements")) {
    if (obj.minimum_system_requirements.processor === null) {
      crearElementoParrafo(containerProcesador);
    } else {
      estructura.querySelector(".procesador").textContent =
        obj.minimum_system_requirements.processor;
    }
  } else {
    crearElementoParrafo(containerProcesador);
  }

  if (obj.hasOwnProperty("minimum_system_requirements")) {
    if (obj.minimum_system_requirements.memory === null) {
      crearElementoParrafo(containerMemoria);
    } else {
      estructura.querySelector(".memoria").textContent =
        obj.minimum_system_requirements.memory;
    }
  } else {
    crearElementoParrafo(containerMemoria);
  }

  if (obj.hasOwnProperty("minimum_system_requirements")) {
    if (obj.minimum_system_requirements.graphics === null) {
      crearElementoParrafo(containerGraficos);
    } else {
      estructura.querySelector(".graficos").textContent =
        obj.minimum_system_requirements.graphics;
    }
  } else {
    crearElementoParrafo(containerGraficos);
  }

  if (obj.hasOwnProperty("minimum_system_requirements")) {
    if (obj.minimum_system_requirements.storage === null) {
      crearElementoParrafo(containerAlmacenaniento);
    } else {
      estructura.querySelector(".almacenamiento").textContent =
        obj.minimum_system_requirements.storage;
    }
  } else {
    crearElementoParrafo(containerAlmacenaniento);
  }

  obj.screenshots.forEach((item) => {
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.id;
    containerGallery.appendChild(img);
  });

  containerDetail.appendChild(estructura);
};
