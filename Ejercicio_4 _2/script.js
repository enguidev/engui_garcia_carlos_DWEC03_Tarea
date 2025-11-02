// Redirección con cuenta atrás hasta 0 usando solo setTimeout

// Recuperamos el párrafo con id countdown
const countdownElement = document.getElementById("countdown");

// Mostramos el valor inicial en pantalla
countdownElement.textContent = "Redirigiendo a Carlos III, en 3 segundos...";

// A los 1 segundo, mostramos "Redirigiendo a Carlos III, en 2 segundos..."
setTimeout(() => {
  countdownElement.textContent = "Redirigiendo a Carlos III, en 2 segundos...";
}, 1000);

// A los 2 segundos, mostramos "Redirigiendo a Carlos III, en 1 segundo..."
setTimeout(() => {
  countdownElement.textContent = "Redirigiendo a Carlos III, en 1 segundo...";
}, 2000);

// A los 3 segundos, mostramos "Redirigiendo a Carlos III, en 0 segundos..." y redirigimos
setTimeout(() => {
  countdownElement.textContent = "Redirigiendo a Carlos III, en 0 segundos...";

  // Redirigimos a la web del centro Carlos III
  window.location.href = "https://cifpcarlos3.es/es";
}, 3000);
