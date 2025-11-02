/*
He colocado un botón de reinicio que elimina el localStorage 
con clave contador coloca en cero el número de clicks y
recarga la página. Aunque no lo hayas pedido es para hacer 
las pruebas 
*/

// Recuperamos los elementos del html que vamos a usar
const clickButton = document.getElementById("clickButton");
const clickCount = document.getElementById("clickCount");
const resetButton = document.getElementById("resetButton");

// Inicializamos el contador desde localStorage (o a 0 si no existe)
let contador = Number(localStorage.getItem("contador")) || 0;

// Mostramos el valor inicial del contador en pantalla
clickCount.textContent = `Número de clicks: ${contador}`;

// Capturamos el evento click del botón con id clickButton
clickButton.addEventListener("click", function () {
  // Verificamos si el contador ha alcanzado el límite a realizar
  if (contador >= Number.MAX_SAFE_INTEGER) {
    alert("Ya no se pueden realizar más clicks");
    return;
  }

  // Incrementamos el contador
  contador++;

  // Actualizamos el valor en localStorage
  localStorage.setItem("contador", contador);

  // Mostramos el nuevo valor en pantalla
  clickCount.textContent = `Número de clicks: ${contador}`;
});

/*
Botón para:
  -Eliminar el localStorage contador.
  -Resetear el contador a cero.
  -Recarga la página.
*/
// Capturamos el evento click al botón de reinicio
resetButton.addEventListener("click", () => {
  // Eliminamos la clave "contador" del localStorage
  localStorage.removeItem("contador");

  // Recargamos la página
  location.reload();
});
