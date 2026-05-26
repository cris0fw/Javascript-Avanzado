import User from "./User.js";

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
