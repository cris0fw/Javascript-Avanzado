const formAgregarMovie = document.getElementById("form-agregar");
const formEliminarMovie = document.getElementById("form-eliminar");
const formBuscarMovie = document.getElementById("formBuscar");
const templateMovie = document.getElementById("templateMovie").content;
const containerMovies = document.querySelector(".container-movies");

let movies = [];
let currentPage = 1;
let perPage = 12;

document.addEventListener("DOMContentLoaded", (e) => {
  const storageMovies = JSON.parse(localStorage.getItem("movies")) || [];

  movies = storageMovies.map((item) => {
    return new Movie(item.id, item.title, item.genero, item.fecha, item.imagen);
  });

  const newMovie = new Movie();
  newMovie.pagination(movies, currentPage);
});

formAgregarMovie.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(formAgregarMovie);
  const [id, title, genero, fecha, imagen] = [...data.values()];

  const newMovie = new Movie(parseInt(id), title, genero, fecha, imagen);
  movies.push(newMovie);

  newMovie.pagination(movies, currentPage);
  localStorage.setItem("movies", JSON.stringify(movies));
});

formEliminarMovie.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(formEliminarMovie);
  const [id] = [...data.values()];

  movies = Movie.deleteMovie(movies, id);

  localStorage.setItem("movies", JSON.stringify(movies));

  const newMovie = new Movie();
  newMovie.pagination(movies, currentPage);
});

formBuscarMovie.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(formBuscarMovie);
  const [buscar] = [...formData.values()];

  console.log(buscar);

  const newMovie = new Movie();
  newMovie.buscarMovie(movies, buscar);
});

document.addEventListener("click", (e) => {
  if (e.target.id === "botonFiltro") {
    const title = e.target.dataset.filtro;

    const newMovie = new Movie();
    newMovie.filtrarMovie(movies, title);
  }
  if (e.target.id === "botonTodo") {
    const newMovie = new Movie();
    newMovie.pagination(movies, currentPage);
  }

  if (e.target.matches(".fa-plus")) {
    const cardVista = e.target.closest(".card-movie");
    const idMovie = parseInt(cardVista.id);

    const findMovie = movies.find((item) => item.id === idMovie);

    if (findMovie) {
      findMovie.setViewMovie = !findMovie.getViewMovie;
      findMovie.movieVista(e);
    }
  }

  if (e.target.id === "left") {
    if (currentPage > 1) {
      currentPage--;
    }

    const newMovie = new Movie();
    newMovie.pagination(movies, currentPage);
  }

  if (e.target.id === "right") {
    const totalPage = Math.ceil(movies.length / currentPage);
    if (currentPage < totalPage) {
      currentPage++;
    }

    const newMovie = new Movie();
    newMovie.pagination(movies, currentPage);
  }
});

class Movie {
  constructor(id, title, genero, fecha, imagen) {
    this.id = id;
    this.title = title;
    this.genero = genero;
    this.fecha = fecha;
    this.imagen = imagen;
  }
  #viewMovie = false;
  #startPage = 1;
  #endPage = 12;

  set setViewMovie(viewMovie) {
    this.#viewMovie = viewMovie;
  }

  get getViewMovie() {
    return this.#viewMovie;
  }

  addMovie() {
    const clone = templateMovie.cloneNode(true);
    const card = clone.querySelector(".card-movie");
    card.querySelector(".card-movie img").src = this.imagen;
    card.id = this.id;
    card.querySelector(".card-movie img").name = this.imagen;
    card.querySelector(".card-movie h2").textContent = this.title;
    return card;
  }

  pintarMovies(arrayMovies) {
    containerMovies.textContent = "";
    const fragment = document.createDocumentFragment();

    arrayMovies.forEach((item) => {
      fragment.appendChild(item.addMovie());
    });

    containerMovies.appendChild(fragment);
  }

  static deleteMovie(arrayMovies, id) {
    return arrayMovies.filter((item) => item.id !== parseInt(id));
  }

  renderizarMovie(arrayMovies) {
    containerMovies.textContent = "";
    const fragment = document.createDocumentFragment();

    arrayMovies.forEach((item) => {
      fragment.appendChild(item.addMovie());
    });

    containerMovies.appendChild(fragment);
  }

  mostrarTodo(arrayMovies) {
    this.renderizarMovie(arrayMovies);
  }

  filtrarMovie(arrayMovies, filtro) {
    const movieFilter = arrayMovies.filter((item) => item.genero === filtro);
    this.renderizarMovie(movieFilter);
  }

  movieVista(e) {
    const cardMovie = e.target.closest(".card-movie");
    const viewMovie = cardMovie.querySelector(".vista");

    if (this.getViewMovie === false) {
      viewMovie.style.display = "none";
    } else {
      viewMovie.style.display = "block";
    }

    console.log(this.#viewMovie);
  }

  buscarMovie(arrayMovies, busqueda) {
    const regex = new RegExp(busqueda, "i");
    const resultado = arrayMovies.filter((item) => regex.test(item.title));
    this.renderizarMovie(resultado);
  }

  pagination(arrayMovies, page) {
    const start = (page - this.#startPage) * this.#endPage;
    const end = start + this.#endPage;

    const sliceArray = arrayMovies.slice(start, end);
    this.renderizarMovie(sliceArray);
  }
}
