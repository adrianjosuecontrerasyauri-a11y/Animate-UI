/* ==========================================================================
   MI-FRAMEWORK.JS - Motor Declarativo (Cero configuración requerida)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  iniciarCambioDeTexto();
  iniciarMaquinaDeEscribir();
  iniciarVentanasModales();
  iniciarCopiarCodigo();
});

/**
 * 1. CAMBIO DE TEXTO DINÁMICO
 * Uso en HTML: <span class="texto-cambiante" data-palabras="Rápido, Flexible, Fácil" data-velocidad="2500">Rápido</span>
 */
function iniciarCambioDeTexto() {
  const elementos = document.querySelectorAll(".texto-cambiante[data-palabras]");

  elementos.forEach((el) => {
    const listaPalabras = el.getAttribute("data-palabras").split(",").map(p => p.trim());
    const velocidad = parseInt(el.getAttribute("data-velocidad")) || 2500;
    let indice = 0;

    if (listaPalabras.length <= 1) return;

    setInterval(() => {
      el.classList.add("oculto"); // Desvanece

      setTimeout(() => {
        indice = (indice + 1) % listaPalabras.length;
        el.textContent = listaPalabras[indice];
        el.classList.remove("oculto"); // Reaparece
      }, 350);
    }, velocidad);
  });
}

/**
 * 2. EFECTO MÁQUINA DE ESCRIBIR
 * Uso en HTML: <span class="texto-maquina" data-palabras="HTML, CSS, JavaScript"></span>
 */
function iniciarMaquinaDeEscribir() {
  const elementos = document.querySelectorAll(".texto-maquina[data-palabras]");

  elementos.forEach((el) => {
    const palabras = el.getAttribute("data-palabras").split(",").map(p => p.trim());
    let indicePalabra = 0;
    let indiceLetra = 0;
    let borrando = false;

    function escribir() {
      const palabraActual = palabras[indicePalabra];

      if (borrando) {
        el.textContent = palabraActual.substring(0, indiceLetra - 1);
        indiceLetra--;
      } else {
        el.textContent = palabraActual.substring(0, indiceLetra + 1);
        indiceLetra++;
      }

      let tiempoEspera = borrando ? 60 : 110;

      if (!borrando && indiceLetra === palabraActual.length) {
        tiempoEspera = 1800; // Pausa al terminar de escribir
        borrando = true;
      } else if (borrando && indiceLetra === 0) {
        borrando = false;
        indicePalabra = (indicePalabra + 1) % palabras.length;
        tiempoEspera = 400;
      }

      setTimeout(escribir, tiempoEspera);
    }

    escribir();
  });
}

/**
 * 3. CONTROL DE VENTANAS MODALES
 * Uso en botón: <button data-abrir-ventana="id-ventana">Abrir</button>
 * Uso en modal: <div id="id-ventana" class="ventana-fondo">...</div>
 */
function iniciarVentanasModales() {
  // Abrir ventanas
  document.querySelectorAll("[data-abrir-ventana]").forEach((boton) => {
    boton.addEventListener("click", (e) => {
      e.preventDefault();
      const idVentana = boton.getAttribute("data-abrir-ventana");
      const ventana = document.getElementById(idVentana);
      if (ventana) ventana.classList.add("activa");
    });
  });

  // Cerrar con botón interno [data-cerrar-ventana]
  document.querySelectorAll("[data-cerrar-ventana]").forEach((botonCerrar) => {
    botonCerrar.addEventListener("click", () => {
      const ventana = botonCerrar.closest(".ventana-fondo");
      if (ventana) ventana.classList.remove("activa");
    });
  });

  // Cerrar al hacer clic fuera de la caja blanca
  document.querySelectorAll(".ventana-fondo").forEach((fondo) => {
    fondo.addEventListener("click", (e) => {
      if (e.target === fondo) {
        fondo.classList.remove("activa");
      }
    });
  });

  // Cerrar con la tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".ventana-fondo.activa").forEach((v) => v.classList.remove("activa"));
    }
  });
}

/**
 * 4. BOTÓN UTILITARIO PARA COPIAR TEXTO/CÓDIGO AL PORTAPAPELES
 * Uso: <button data-copiar="texto a copiar">Copiar</button>
 */
function iniciarCopiarCodigo() {
  document.querySelectorAll("[data-copiar]").forEach((boton) => {
    boton.addEventListener("click", () => {
      const texto = boton.getAttribute("data-copiar");
      const textoOriginal = boton.textContent;
      navigator.clipboard.writeText(texto).then(() => {
        boton.textContent = "¡Copiado!";
        setTimeout(() => { boton.textContent = textoOriginal; }, 1500);
      });
    });
  });
}
