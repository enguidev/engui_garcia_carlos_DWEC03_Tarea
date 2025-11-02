// Recuperamos los elementos del html que necesitaremos
const button = document.getElementById("openWindow");

// Capturamos el click submit del botón
button.addEventListener("click", function () {
  openNewWindow();
});

// Método que abre una nueva ventana con la fecha

function openNewWindow() {
  let fecha = new Date(); // Hacemos uso del objeto Date
  let day = fecha.getDate(); // Asignamos el número de día a la variable day
  let month = fecha.getMonth() + 1; // Le sumamos 1, porque el mes de enero sería el 1
  let year = fecha.getFullYear(); // Asignamos el número de año a la variable year

  // calculamos los días hasta fin de año
  let finDeAnio = new Date(year, 11, 31); // 31 de diciembre del año actual

  // Calculamos la diferencia en milisegundos y se lo asignamos a la variable diferenciaEnMilisegundos
  let diferenciaEnMilisegundos = finDeAnio - fecha;

  // Lo convertimos en días
  let diasRestantes = Math.ceil(
    diferenciaEnMilisegundos / (1000 * 60 * 60 * 24)
  );

  // Creamos el mensaje
  let message = `Hoy es ${day}/${month}/${year} y faltan ${diasRestantes} días para fin de año`;

  // Nueva ventana (carga el archivo new.html) con un ancho de 600 pixeles y un alto de 400 pixeles
  let newWindow = window.open("new.html", "new", "width=600,height=400");

  // Cargamos la nueva ventana
  newWindow.onload = function () {
    newWindow.document.getElementById("result").innerText = message;
  };
}
