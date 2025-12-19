var pregunta = window.confirm("Quieres casarte conmigo?");

// if(pregunta == true){
//     alert("Te amo");
// }

// let respuesta = false;

// while (respuesta === false) {
//     respuesta = window.confirm("¿Quieres casarte conmigo?");
// }

// alert("💍 ¡Te amo!");

// Lista de preguntas posibles
const preguntas = [
  "¿Quieres casarte conmigo?",
  "¿Seguro que no? 🤔",
  "Vamos, di que sí ❤️",
  "No seas tímido, acepta 💍",
  "¡No me ignores! 😅",
  "Última oportunidad... ¿sí o no?",
  "Si dices que no, pregunto otra vez 😎"
];

let respuesta = false;

// Bucle infinito hasta que el usuario acepte
while (respuesta === false) {
    // Elegir una pregunta aleatoria
    const indice = Math.floor(Math.random() * preguntas.length);
    respuesta = window.confirm(preguntas[indice]);
}

// Cuando finalmente diga que sí:
alert("❤️ ¡Te amo!");