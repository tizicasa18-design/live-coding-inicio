// Vamos a construir la interactividad paso a paso durante la clase.
console.log("un mensaje!");

console.log("segundo mensaje")

//aca busco un boton
const mensajeBienvenida = document.querySelector("#mensaje")

const miNombre = "Tiziana";

const BotonTema = document.querySelector("#boton-tema");

const botonMostrarSaludo = document.querySelector("#boton-saludo")
console.log (botonMostrarSaludo);

botonMostrarSaludo.addEventListener("click", function(){
console.log("Hiciste click")
mensajeBienvenida.textContent= "Hola " + miNombre;



}); 

BotonTema.addEventListener("click", function (){
    console.log (document.body);
    document.body.classList.toggle("tema-oscuro");
}
);