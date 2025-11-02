/*
He intentado controlar todo lo posible con ambos botones:

  -Si escribimos una cadena con letras y/o espacios repetidos
   y pulsamos 'codificar', mostrará la cadena codificada, pero 
   si en vez de clicar en codificar, clicamos en 'descodificar'
   mostrará un mensaje con el error correspondiente.

  -Si escribimos un mensaje codificado y clicamos en 'codificar',
   se mostrará el mensaje de error correspondiente, pero si pulsamos
   en 'decodificar' nos mostrará el mensaje como sería descodificado.

  -Si escribimos números y le damos a 'codificar' o a 'descodificar', 
  nos saldrá el error correspondiente en cada caso.

  -Según salga un error o sin error, tanto el texto que se muestra 
   como el borde del input se mostrará rojo o verde respectivamente.
   Cuando borremos el texto del input, el borde de este se mostrará
   en su color por defecto y se eliminará el contenedor con el mensaje.

  -Si introducimos un texto codificado muy largo (por ejemplo 120a)
   y pulsamos en 'Descodificar', he controlado por css que no se desborde 
   horizontalmente y tenga salto de línea.
   
*/

// Recuperamos los elementos del html que vamos a usar
const inputText = document.getElementById("inputText");
const compressBtn = document.getElementById("compressButton");
const decompressBtn = document.getElementById("decompressButton");
const result = document.getElementById("result");
const resultContainer = document.getElementById("result_container");

// Evento para resetear estilos cuando el input está vacío
inputText.addEventListener("input", function () {
  if (inputText.value === "") {
    // Ocultamos el contenedor de resultados
    resultContainer.classList.add("hidden");
    resultContainer.classList.remove("success", "error");

    // Quitamos las clases de éxito/error del input
    inputText.classList.remove("success", "error");

    // Limpiamos el mensaje
    result.textContent = "";
  }
});

// Capturamos el evento click del botón con id compressButton
compressBtn.addEventListener("click", function () {
  // Obtenemos el texto del input
  const cadena = inputText.value;

  // Si la cadena contiene números...
  if (/\d/.test(cadena)) {
    mostrarResultado("Error: La cadena no puede contener números", "error");
    return;
  }

  // Si la cadena está vacía...
  if (cadena === "") {
    mostrarResultado(
      "Error: No ha introducido ninguna cadena (sólo se admite letras y espacios)",
      "error"
    );
    return;
  }

  // Verificamos si hay al menos una letra repetida o un espacio
  let tieneRepetidos = false;
  for (let i = 0; i < cadena.length; i++) {
    if (cadena[i] === " " || cadena[i] === cadena[i + 1]) {
      tieneRepetidos = true;
      break;
    }
  }

  // Si no hay repeticiones ni espacios, mostramos error
  if (!tieneRepetidos) {
    mostrarResultado(
      "Error: No se puede codificar. La cadena no contiene letras repetidas ni espacios.",
      "error"
    );
    return;
  }

  // Si todo está correcto, comprimimos la cadena
  const comprimida = comprimir(cadena);
  mostrarResultado(`Cadena "${cadena}" comprimida: "${comprimida}"`, "success");
});

// Capturamos el evento click del botón con id decompressButton
decompressBtn.addEventListener("click", function () {
  // Obtenemos el texto del input
  const cadena = inputText.value;

  // Si el input está vacío...
  if (cadena === "") {
    mostrarResultado("Error: Introduce una cadena codificada", "error");
    return;
  }

  // Validamos que la cadena tenga un formato válido para descomprimir
  // Primero verificamos si tiene números (si no, no está comprimida)
  let tieneNumeros = /\d/.test(cadena);

  if (!tieneNumeros) {
    mostrarResultado(
      "Error: La cadena no está comprimida. Debe contener números para descomprimir",
      "error"
    );
    return;
  }

  // Debe tener al menos una letra o símbolo después de los números
  let tieneFormato = false;
  for (let i = 0; i < cadena.length; i++) {
    // Si encontramos una letra, ?, o cualquier carácter no numérico
    if (!/\d/.test(cadena[i])) {
      tieneFormato = true;
      break;
    }
  }

  // Si la cadena solo contiene números...
  if (!tieneFormato) {
    mostrarResultado(
      "Error: Formato inválido. La cadena debe contener letras o símbolos, no solo números",
      "error"
    );
    return;
  }

  // Usamos la función descomprimir
  const descomprimida = descomprimir(cadena);
  mostrarResultado(
    `Cadena "${cadena}" descomprimida: "${descomprimida}"`,
    "success"
  );
});

/**
 * Función que muestra el resultado con el estilo correspondiente
 * y aplica las clases al input y al contenedor según el tipo (success o error)
 */
function mostrarResultado(mensaje, tipo) {
  // Quitamos la clase hidden del contenedor para mostrarlo
  resultContainer.classList.remove("hidden");

  // Quitamos las clases previas del contenedor
  resultContainer.classList.remove("success", "error");

  // Quitamos las clases previas del input
  inputText.classList.remove("success", "error");

  // Añadimos la clase según el tipo al contenedor
  resultContainer.classList.add(tipo);

  // Añadimos la clase según el tipo al input
  inputText.classList.add(tipo);

  // Mostramos el mensaje
  result.textContent = mensaje;

  // Color del texto según el tipo
  if (tipo === "success") {
    result.style.color = "#2e7d32"; // Verde oscuro
  } else {
    result.style.color = "#c62828"; // Rojo oscuro
  }
}

// a)
// Función comprimir que recibe una cadena y devuelve la cadena comprimida
function comprimir(cadena) {
  // Inicializamos una variable de tipo string
  let resultado = "";
  let i = 0;

  // Mientras que la longitud de la cadena sea mayor que el valor del contador i (inicializado a 0)...
  while (i < cadena.length) {
    // Guardamos el carácter actual
    let caracterActual = cadena[i];
    // Empezamos contando 1
    let contador = 1;

    // Contamos cuántas veces se repite el carácter consecutivamente
    while (
      i + contador < cadena.length &&
      cadena[i + contador] === caracterActual
    ) {
      contador++;
    }

    // Si es un espacio, lo sustituimos por ?
    if (caracterActual === " ") {
      if (contador > 1) {
        resultado += contador + "?";
      } else {
        resultado += "?";
      }
    } else {
      // Si se repite más de una vez, añadimos: número + carácter
      // Si no, solo añadimos el carácter
      if (contador > 1) {
        resultado += contador + caracterActual;
      } else {
        resultado += caracterActual;
      }
    }

    // Avanzamos tantas posiciones como caracteres repetidos encontramos
    i += contador;
  }

  // Retornamos el mensaje
  return resultado;
}

// b)
// Función descomprimir que recibe una cadena en formato comprimido y devuelve la cadena original
function descomprimir(cadena) {
  // Inicializamos una variable de tipo string
  let resultado = "";
  let i = 0;

  while (i < cadena.length) {
    let numero = "";

    // Leemos todos los dígitos consecutivos
    while (i < cadena.length && /\d/.test(cadena[i])) {
      numero += cadena[i];
      i++;
    }

    // Si no había número, significa que el carácter aparece 1 vez
    if (numero === "") {
      numero = "1";
    }

    // El siguiente carácter es el que debemos repetir
    if (i < cadena.length) {
      let caracter = cadena[i];

      // Si es ?, lo convertimos en espacio
      if (caracter === "?") {
        caracter = " ";
      }

      // Repetimos el carácter tantas veces como indique el número
      resultado += caracter.repeat(parseInt(numero));
      i++;
    }
  }

  // Retornamos el mensaje
  return resultado;
}
