// ==============================
// Simulador simple: evaluación de materia
// ==============================

// constantes
const UMBRAL_APROBACION = 6;
const UMBRAL_PROMOCION = 8;

// array para guardar las notas
const notas = [];

// Función que determina el estado según la nota
function estadoMateria(nota) {
  if (nota < UMBRAL_APROBACION) {
    return "DESAPROBADA";
  } else if (nota < UMBRAL_PROMOCION) {
    return "APROBADA";
  } else {
    return "PROMOCIONADA";
  }
}

// Función principal
function iniciar() {
  let continuar = true;

  while (continuar) {
    let entrada = prompt("Ingresá la nota del alumno (1 a 10). Cancelar para salir.");

    if (entrada === null) {
      break; // usuario canceló
    }

    let nota = Number(entrada);

    if (nota >= 1 && nota <= 10) {
      notas.push(nota);
      let estado = estadoMateria(nota);
      console.log("Nota: " + nota + " → " + estado);
      alert("Resultado:\nNota: " + nota + "\nEstado: " + estado);
    } else {
      alert("Ingresá un número entre 1 y 10.");
    }

    continuar = confirm("¿Querés evaluar otra nota?");
  }

  // Mostrar resumen final
  if (notas.length > 0) {
    let suma = 0;
    let desaprobadas = 0;
    let aprobadas = 0;
    let promocionadas = 0;

    for (let i = 0; i < notas.length; i++) {
      suma = suma + notas[i];
      let estado = estadoMateria(notas[i]);

      if (estado === "DESAPROBADA") {
        desaprobadas = desaprobadas + 1;
      } else if (estado === "APROBADA") {
        aprobadas = aprobadas + 1;
      } else {
        promocionadas = promocionadas + 1;
      }
    }

    let promedio = suma / notas.length;

    alert(
      "Resumen final:\n" +
      "Notas ingresadas: " + notas.length + "\n" +
      "Promedio: " + promedio + "\n" +
      "Desaprobadas: " + desaprobadas + "\n" +
      "Aprobadas: " + aprobadas + "\n" +
      "Promocionadas: " + promocionadas
    );
  } else {
    console.log("No se ingresaron notas.");
  }
}

// Ejecutar automáticamente
iniciar();
