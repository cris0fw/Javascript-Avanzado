# Conceptos Javascript avanzado

## Promesas, Async y Await

---

### Callback

Una funcion callback es una funcion que se pasa a otra funcion como un argumento que luego se invoca dentro de la funcion externa para completar algun tipo de rutina o accion
-Cada vez se ocupan menos
-pasar una funcion como argumento

**EL EJEMPLO DE TODO ESTO VA A ESTAR EN USER.JS**

```js
import User from "./User.js";

const findById = (id, callback) => {
  const findId = User.find((item) => item.id === id);
  if (findId) {
    callback(null, findId);
  } else {
    callback("No se encontro el id" + id);
  }
};

findById(16, (err, post) => {
  if (err) {
    return console.log(err);
  }
  console.log(post);
});
```

### Callback Hell

Los callback hell pasan cuando empezás a meter callbacks dentro de callbacks dentro de callbacks, y el código termina muy difícil de leer y mantener.
**Difícil de leer**
**Difícil de debuggear**
**Manejar errores se vuelve un caos**
**Mantener el código cuesta más**

### Promesas

Una promesa es un objeto que representa la terminacion o el fracaso de una operacion asincrona

**EL EJEMPLO DE TODO ESTO VA A ESTAR EN USER.JS**

```js
import User from "./User.js";

const findById = (id) => {
  const post = User.find((item) => item.id === id);

  const promesa = new Promise((resolve, reject) => {
    if (post) {
      resolve(post);
    } else {
      reject("No se encontro el id " + id);
    }
  });

  return promesa;
};

findById(1)
  .then((post) => console.log(post))
  .catch((err) => console.log(err));
```

### Promesas Hell

```js
findById(1)
  .then((post) => {
    console.log(post);
    return findById(4);
  })
  .then((post) => {
    console.log(post);
    return findById(10);
  })
  .then((post) => {
    console.log(post);
    return findById(16);
  })
  .then((post) => console.log(post))

  .catch((err) => console.log(err));
```

### Async await

**Aync** La declaracion de funcion async define una funcion asincrona la cual devuelve una async function
**Await** El operador await es usado para esperar una Promise. Solo puede ser usado dentro de una funcion async function

```js
import User from "./User.js";

const findById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const post = User.find((item) => item.id === id);
      if (post) {
        resolve(post);
      } else {
        reject("No se encontro el id " + id);
      }
    });
  }, 2000);
};

const buscar = async (id) => {
  let loading = true;
  try {
    const buscando = await findById(id);
    console.log(buscando);
  } catch (error) {
    console.log();
  } finally {
    loading = false;
  }
};

buscar(4);
```

### PromiseAll

```js
import User from "./User.js";

const findById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const post = User.find((item) => item.id === id);
      if (post) {
        resolve(post);
      } else {
        reject("No se encontro el id " + id);
      }
    });
  }, 2000);
};

const buscar = async () => {
  let loading = true;
  try {
    const buscando = await Promise.all([findById(2), findById(10)]);
    console.log(buscando);
  } catch (error) {
    console.log();
  } finally {
    loading = false;
  }
};

buscar();
```

ADVERTENCIA: El promiseAll me va a traer todas las promesas que yo quiera el problema es que si hay ejemplo un id que no existe me va a ejecutar directamente del catch

### Fetch API

Proporciona una interfaz para recuperar recursos (incluso a traves de la red) resultara tambien familiar a cualquiera que haya usado XMLhttpRequest pero la nueva api ofrece un conjunto de caracteristicas mas potentes y flexible.
-El metodo fetch toma un argumento obligatorio, la ruta de acceso al recurso que desea recuperar
-Devuelve una promise que resuelve en Response a esa peticion sea o no correcta
-Una vez que response es recuperada. Hay varios metodos disponibles para definir cual es el contenido del cuerpo y como se debe manejar

**CON PROMESAS**

```js
const url = "http://jsonplaceholder.typicode.com/users/";

const findById = (id) => {
  fetch(url + id)
    .then((api) => api.json())
    .then((data) => console.log(data))
    .catch((err) => console.log(err));
};

findById(5);
```

**FETCH**

```js
const url = "http://jsonplaceholder.typicode.com/users/";

const findById = async (id) => {
  const res = await fetch(url + id);
  const data = await res.json();
  console.log(data);
};

findById(6);
```

---

## Ajax, Fetch

---

### Ajax

Javascript asincrono + xml (ya no se usa mas) ahora se usa json
AJAX no es una tecnologia por si misma, es un termino que describe un nuevo modo de utilizar conjuntamente varias tecnologias existentes.
Antes se usaba XMLHttpRequest ahora se usa Fetch

### Fetch con ejemplo de POST

```js
const url = "";

const PostData = async (url, data = {}) => {
  const res = fetch(url, {
    method: "POST",
    mode: "cors",
    cache: "no-cache",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      //"Content-Type": "application/x-www-form-urlencoded"
    },
    redirect: "follow",
    referrerPolicy: "no-referrer",
    body: JSON.stringify(data), // Esto proviene de los inputs el data
  });
  return res.json();
};
```

---

## Programacion orientada a objetos

---

### Funciones constructorras

```js
function Persona(nombre) {
  this.nombre = nombre;

  this.saludar = function () {
    return `${this.nombre} dice hola`;
  };
}

const cristian = new Persona("Cristian");
console.log(cristian.saludar());
```

### Prototipos de objeto

Los prototipos son un mecanismo mediante el cual los objetos en javascript heredan caracteristicas entre si.

```js
function Persona(nombre) {
  this.nombre = nombre;

  this.saludar = function () {
    return `${this.nombre} dice hola`;
  };
}

Persona.prototype.saludarIngles = function () {
  return `${this.nombre} says hello`;
};

const cristian = new Persona("Cristian");
console.log(cristian.saludarIngles());
```

### Class

Las clases son una mejora sintactica sobre la herencia basada en prototipos de javascript
La sintaxis de las clases no introduce un nuevo modelo de herencia orientada a objetos en javascript
las clases de javascript proveen una sintaxis mucho mas clara y simple para crear objetos y lidiar con la herencia

```js
class Persona {
  constructor(name) {
    this.name = name;
  }

  saludar() {
    return `Hola, mi nombre es ${this.name}`;
  }
}

const persona1 = new Persona("Juan");
console.log(persona1.saludar());
```

### Get y Setter

El encapsulamiento simplemente encapsula las propiedades de un objeto para que no sean accesibles de manera publica y si deseas acceder a ellos externamente tendras que usar metodos get y set (los cuales se definen con anterioridad)
Los **get** no reciben parametros
los **set** pueden recibir solo un parametros
los **set** y **get** se llaman sin parentesis

```js
class Persona {
  constructor(name) {
    this.name = name;
  }

  get setName() {
    return this.name;
  }

  set setName(name) {
    this.name = name;
  }

  saludar() {
    return `Hola, mi nombre es ${this.name}`;
  }
}

const persona1 = new Persona("Juan");
persona1.setName = "Cristian";
console.log(persona1.saludar());
```

### Static

La palabra clave **static** define un metodo estatico para una clase.
Los metodos estaticos son llamados sin instanciar su clase y no pueden ser llamados mediante una instancia de clase
Los metodos estaticos son a menudo usados para crear funciones de utilidad para una aplicacion.

```js
class Persona {
  constructor(name) {
    this.name = name;
  }

  saludar() {
    return `Hola, mi nombre es ${this.name}`;
  }

  static despedirse() {
    console.log("Adios, me estoy despidiendo");
  }
}

Persona.despedirse();
```

### Heredar

La palabra clave extends es usada en declaraciones de clase o expresiones de clase para crear una clase hija

Los metodos se sobre escriben de la clase padre a la clase hijo que hereda del padre

```js
class Persona {
  constructor(name) {
    this.name = name;
  }

  get setName() {
    return this.name;
  }

  set setName(name) {
    this.name = name;
  }

  saludar() {
    return `Hola, mi nombre es ${this.name}`;
  }
}

class Empleado extends Persona {
  saludar() {
    return `Hola, soy un empleado y mi nombre es ${this.name}`;
  }
}

const emplaeado1 = new Empleado("Juan");
console.log(emplaeado1.saludar());
```

### Super

```js
class Persona {
  constructor(name) {
    this.name = name;
  }

  get setName() {
    return this.name;
  }

  set setName(name) {
    this.name = name;
  }

  saludar() {
    return `Hola, mi nombre es ${this.name}`;
  }
}

class Empleado extends Persona {
  constructor(name, age, email) {
    super(name); // esto lo que se va a mantener
    this.age = age;
    this.email = email;
  }

  saludar() {
    return `Hola, soy un empleado y mi nombre es ${this.name}`;
  }
}

const emplaeado1 = new Empleado("Juan", 30, "juan@example.com");
console.log(emplaeado1);
```

### Private class fields

Las propiedades de clase son publicas de forma predeterminada y se pueden examinar o modificar fuera de la clase.
Sin embargo, existe una propuesta experimental para permitir la definicion de campos de clase privados utilizando el prefijo #hash

```js
class Persona {
  constructor(name) {
    this.name = name;
  }

  get setName() {
    return this.name;
  }

  set setName(name) {
    this.name = name;
  }

  saludar() {
    return `Hola, mi nombre es ${this.name}`;
  }
}

class Empleado extends Persona {
  #salario;
  #puesto;
  #trabajos = [];

  get getSalario() {
    return this.#salario;
  }

  set setSalario(salario) {
    this.#salario = salario;
  }

  get getPuesto() {
    return this.#puesto;
  }

  set setPuesto(puesto) {
    this.#puesto = puesto;
  }

  get getTrabajos() {
    return this.#trabajos;
  }

  set setTrabajos(trabajos) {
    this.#trabajos.push(trabajos);
  }

  saludar() {
    return `Hola, soy un empleado y mi nombre es ${this.name}`;
  }
}

const empleado1 = new Empleado("Cristian");
empleado1.setSalario = 50000;
empleado1.setPuesto = "Desarrollador";
empleado1.setTrabajos = "Desarrollar una aplicación web";
empleado1.setTrabajos = "Mantener la base de datos";
console.log(empleado1.getTrabajos);
console.log(empleado1.#salario); // Error: No se puede acceder a una propiedad privada fuera de la clase
```

---

## Modulos

---

### Export e Import

Es cuando tengo dos archivos de javascirpt y quiero que un array, o datos viaje a otro modulo ejemplo tengo
-App.js
-User.js

-En users.js

```js
const post = [
  {
    userId: 1,
    id: 1,
    title: "Aprender JavaScript",
    description: "Estudiar variables, funciones y arrays en JavaScript.",
  },
  {
    userId: 2,
    id: 2,
    title: "Practicar React",
    description: "Crear componentes reutilizables usando React.",
  },
  {
    userId: 3,
    id: 3,
    title: "Diseñar Landing Page",
    description: "Construir una landing page responsive con CSS.",
  }
]

export post
```

Y en el app.js vamos a recibirlo con un import

```js
import { User } from "./User.js";
console.log(User);
```

Y con as podemos cambiarle el nombre

```js
import { User as name } from "./User.js";
console.log(name);
```

Y en el html vamos a poner el type="module"

```js
<script type="module" src="app.js"></script>
```

### Export default

Solo exporta una sola cosa

```js
const post = [
  {
    userId: 1,
    id: 1,
    title: "Aprender JavaScript",
    description: "Estudiar variables, funciones y arrays en JavaScript.",
  },
  {
    userId: 2,
    id: 2,
    title: "Practicar React",
    description: "Crear componentes reutilizables usando React.",
  },
  {
    userId: 3,
    id: 3,
    title: "Diseñar Landing Page",
    description: "Construir una landing page responsive con CSS.",
  },
];

export default post;
```

### LocalStorage

Permite guardar datos en el navegador los datos persisten almacenados entre de las diferentes sesiones de navegacion.
Localstorage es similar a session storage. La unica diferencia es que, mientras los datos almacenados en localStorage no tienen fecha de expiracion, **los datos almacenados de session storage son eliminados** cuando finaliza la session del navegador lo cual ocurre cuando se cierra la pagina las claves y los valores son siempre cadenas de texto.

```js
//Establezco en localstorage un valor
localStorage.setItem("cadenaTexto", "aca se guarda en cadena de texto");

//Obtengo el valor
localStorage.getItem("cadenaTexto");

//Eliminamos el valor de localStorage
localStorage.remove("cadenaTexto");

//Destruimos todo lo que esta guardado en localStorage
localStorage.clear();
```

### JSON.stringify() y JSON.parse()

**JSON.stringigy()** El metodo JSON.stringify() convierte un objeto o valor de javascript en una cadena de texto JSON
**JSON.parse()** El metodo JSON.parse() analiza una cadena de texto como JSON

```js
const frutas = [
  {
    name: "Manzana",
    color: "Roja",
    price: 1.5,
  },
  {
    name: "Banana",
    color: "Amarilla",
    price: 0.5,
  },
  {
    name: "Naranja",
    color: "Naranja",
    price: 0.8,
  },
];

localStorage.setItem("frutas", JSON.stringify(frutas));
const obtenerFrutas = JSON.parse(localStorage.getItem("frutas"));
```

### Metodo closets

Sirve para buscar desde arriba en el arbol del dom desde un elemento hasta encontrar el ancestro mas cercano que coincida con un selector CSS

```html
<div class="card">
  <div class="content">
    <button id="btn">Eliminar</button>
  </div>
</div>
```

```js
const btn = document.getElementById("btn");

btn.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  console.log(card);
});
```

### URLSearchParams, window.location.search

Esto sirve para renderizar paginas dinamicas ejemplo tenes que tener dos paginas ejemplo app.html y detalles.html

app.html

```html
<a href="" class="detalles">Detalles del juego</a>
```

En api.js

```js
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
```

Cuando apriete una etiqueta a me tiene que llevar a detailles.html

```js
const param = new URLSearchParams(window.location.search);
const gameId = param.get("id");

const apiDetaild = async (id) => {
  try {
    const res = await fetch(`https://www.freetogame.com/api/game?id=${id}`);
    const data = await res.json();

    renderDetailGame(data);
  } catch (error) {
    console.log(error);
  }
};
```

---
