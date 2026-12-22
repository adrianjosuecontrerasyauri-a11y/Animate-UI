/* ==========================================================================
   MI-FRAMEWORK.JS - Archivo Único (Motor Declarativo en Español)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  iniciarCambioDeTexto();
  iniciarMaquinaDeEscribir();
  iniciarTextoOnda();
  iniciarContadores();
  iniciarCopiarCodigo();
  iniciarNavegacionMovil();
  iniciarPestanas();
  iniciarAcordeones();
  iniciarCarruseles();
  iniciarVentanasModales();
  iniciarFormularios();
});

function iniciarCambioDeTexto() {
  document.querySelectorAll(".texto-cambiante[data-palabras]").forEach((el) => {
    const palabras = el.getAttribute("data-palabras").split(",").map((p) => p.trim());
    const velocidad = parseInt(el.getAttribute("data-velocidad"), 10) || 2500;
    let indice = 0;
    if (palabras.length <= 1) return;

    setInterval(() => {
      el.classList.add("oculto");
      setTimeout(() => {
        indice = (indice + 1) % palabras.length;
        el.textContent = palabras[indice];
        el.classList.remove("oculto");
      }, 350);
    }, velocidad);
  });
}

function iniciarMaquinaDeEscribir() {
  document.querySelectorAll(".texto-maquina[data-palabras]").forEach((el) => {
    const palabras = el.getAttribute("data-palabras").split(",").map((p) => p.trim());
    let iPalabra = 0, iLetra = 0, borrando = false;

    function escribir() {
      const actual = palabras[iPalabra];
      el.textContent = borrando ? actual.substring(0, iLetra - 1) : actual.substring(0, iLetra + 1);
      iLetra += borrando ? -1 : 1;

      let espera = borrando ? 60 : 110;
      if (!borrando && iLetra === actual.length) { espera = 1800; borrando = true; }
      else if (borrando && iLetra === 0) { borrando = false; iPalabra = (iPalabra + 1) % palabras.length; espera = 400; }
      setTimeout(escribir, espera);
    }
    escribir();
  });
}

function iniciarTextoOnda() {
  document.querySelectorAll(".texto-onda").forEach((el) => {
    const texto = el.textContent;
    el.innerHTML = "";
    [...texto].forEach((letra, i) => {
      const span = document.createElement("span");
      span.textContent = letra === " " ? "\u00A0" : letra;
      span.style.animationDelay = `${i * 0.08}s`;
      el.appendChild(span);
    });
  });
}

function iniciarContadores() {
  document.querySelectorAll(".texto-contador[data-destino]").forEach((el) => {
    const destino = parseInt(el.getAttribute("data-destino"), 10) || 0;
    const duracion = parseInt(el.getAttribute("data-duracion"), 10) || 1500;
    const prefijo = el.getAttribute("data-prefijo") || "";
    const sufijo = el.getAttribute("data-sufijo") || "";
    let inicio = null;

    function animar(tiempo) {
      if (!inicio) inicio = tiempo;
      const progreso = Math.min((tiempo - inicio) / duracion, 1);
      const valor = Math.floor(progreso * destino);
      el.textContent = `${prefijo}${valor}${sufijo}`;
      if (progreso < 1) requestAnimationFrame(animar);
      else el.textContent = `${prefijo}${destino}${sufijo}`;
    }
    requestAnimationFrame(animar);
  });
}

function iniciarCopiarCodigo() {
  document.addEventListener("click", (evento) => {
    const boton = evento.target.closest(".boton-copiar");
    if (!boton) return;
    const padre = boton.closest(".tarjeta, .contenedor, section") || document;
    const pre = padre.querySelector(".bloque-codigo pre");
    const texto = pre ? pre.textContent : "";
    if (!texto) return;

    const original = boton.textContent;
    const confirmar = () => {
      boton.textContent = "¡Copiado!";
      setTimeout(() => { boton.textContent = original; }, 1500);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(confirmar).catch(() => copiarRespaldo(texto, confirmar));
    } else {
      copiarRespaldo(texto, confirmar);
    }
  });
}

function copiarRespaldo(texto, alTerminar) {
  const area = document.createElement("textarea");
  area.value = texto;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  try { document.execCommand("copy"); alTerminar(); } finally { document.body.removeChild(area); }
}

function iniciarNavegacionMovil() {
  document.querySelectorAll(".barra-navegacion").forEach((barra) => {
    const boton = barra.querySelector(".boton-menu-movil");
    const menu = barra.querySelector(".menu-enlaces");
    if (!boton || !menu) return;

    const cerrado = boton.getAttribute("data-icono-cerrado") || "☰";
    const abiertoIcono = boton.getAttribute("data-icono-abierto") || "✕";

    function estado(abierto) {
      menu.classList.toggle("abierto", abierto);
      boton.classList.toggle("abierto", abierto);
      boton.setAttribute("aria-expanded", String(abierto));
      boton.textContent = abierto ? abiertoIcono : cerrado;
    }

    boton.addEventListener("click", (e) => { e.stopPropagation(); estado(!menu.classList.contains("abierto")); });
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => estado(false)));
    document.addEventListener("click", (e) => { if (!barra.contains(e.target)) estado(false); });
  });
}

function iniciarPestanas() {
  document.querySelectorAll(".pestanas").forEach((grupo) => {
    const botones = grupo.querySelectorAll(".pestana-boton[data-pestana]");
    const paneles = grupo.querySelectorAll(".pestana-panel");
    botones.forEach((boton) => {
      boton.addEventListener("click", () => {
        const id = boton.getAttribute("data-pestana");
        botones.forEach((b) => b.classList.remove("activa"));
        paneles.forEach((p) => p.classList.remove("activa"));
        boton.classList.add("activa");
        const panel = document.getElementById(id);
        if (panel) panel.classList.add("activa");
      });
    });
  });
}

function iniciarAcordeones() {
  document.querySelectorAll(".acordeon").forEach((acordeon) => {
    const exclusivo = acordeon.getAttribute("data-exclusivo") === "true";
    acordeon.querySelectorAll(".acordeon-titulo").forEach((boton) => {
      boton.addEventListener("click", () => {
        const item = boton.closest(".acordeon-item");
        if (!item) return;
        const abrir = !item.classList.contains("abierto");
        if (exclusivo) acordeon.querySelectorAll(".acordeon-item").forEach((o) => { if (o !== item) o.classList.remove("abierto"); });
        item.classList.toggle("abierto", abrir);
      });
    });
  });
}

function iniciarCarruseles() {
  document.querySelectorAll(".carrusel").forEach((carrusel) => {
    const pista = carrusel.querySelector(".carrusel-pista");
    const slides = carrusel.querySelectorAll(".carrusel-diapositiva");
    const anterior = carrusel.querySelector(".carrusel-anterior");
    const siguiente = carrusel.querySelector(".carrusel-siguiente");
    const contPuntos = carrusel.querySelector(".carrusel-indicadores");
    if (!pista || slides.length === 0) return;

    let idx = 0;
    const total = slides.length;
    const autoMs = parseInt(carrusel.getAttribute("data-auto"), 10);
    let timer = null;
    const puntos = [];

    if (contPuntos) {
      contPuntos.innerHTML = "";
      slides.forEach((_, i) => {
        const p = document.createElement("button");
        p.type = "button";
        p.className = "carrusel-punto" + (i === 0 ? " activo" : "");
        p.addEventListener("click", () => { irA(i); reiniciar(); });
        contPuntos.appendChild(p);
        puntos.push(p);
      });
    }

    function irA(n) {
      idx = (n + total) % total;
      pista.style.transform = `translateX(-${idx * 100}%)`;
      puntos.forEach((p, i) => p.classList.toggle("activo", i === idx));
    }

    if (anterior) anterior.addEventListener("click", () => { irA(idx - 1); reiniciar(); });
    if (siguiente) siguiente.addEventListener("click", () => { irA(idx + 1); reiniciar(); });

    function iniciar() { if (autoMs > 0) timer = setInterval(() => irA(idx + 1), autoMs); }
    function reiniciar() { if (timer) { clearInterval(timer); iniciar(); } }
    iniciar();
  });
}

function iniciarVentanasModales() {
  document.addEventListener("click", (evento) => {
    const abrir = evento.target.closest("[data-abrir]");
    if (abrir) {
      evento.preventDefault();
      const v = document.getElementById(abrir.getAttribute("data-abrir"));
      if (v) v.classList.add("abierta");
      return;
    }

    const aceptar = evento.target.closest("[data-aceptar]");
    if (aceptar) {
      const msg = aceptar.getAttribute("data-aceptar-mensaje");
      if (msg) alert(msg);
      const v = aceptar.closest(".ventana");
      if (v) v.classList.remove("abierta");
      return;
    }

    const cerrar = evento.target.closest("[data-cerrar]");
    if (cerrar) {
      const v = cerrar.closest(".ventana");
      if (v) v.classList.remove("abierta");
      return;
    }

    if (evento.target.classList && evento.target.classList.contains("ventana")) {
      evento.target.classList.remove("abierta");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") document.querySelectorAll(".ventana.abierta").forEach((v) => v.classList.remove("abierta"));
  });
}

function iniciarFormularios() {
  document.querySelectorAll(".formulario[data-aviso='true']").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let aviso = form.querySelector(".mensaje-formulario");
      if (!aviso) {
        aviso = document.createElement("div");
        aviso.className = "alerta alerta-exito mensaje-formulario margen-arriba";
        form.appendChild(aviso);
      }
      aviso.innerHTML = "<strong>¡Enviado!</strong> Formulario procesado correctamente.";
function iniciarVentanasModales() {
  let ultimoActivador = null;

  function abrirVentana(id, activador) {
    const ventana = document.getElementById(id);
    if (!ventana || !ventana.classList.contains("ventana")) return;
    ultimoActivador = activador || document.activeElement;
    ventana.classList.add("abierta");
    ventana.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const focoInicial = ventana.querySelector("[data-cerrar], button, [href], input");
    if (focoInicial) focoInicial.focus({ preventScroll: true });
  }

  function cerrarVentana(ventana) {
    if (!ventana) return;
    ventana.classList.remove("abierta");
    ventana.setAttribute("aria-hidden", "true");

    if (!document.querySelector(".ventana.abierta")) {
      document.body.style.overflow = "";
    }
    if (ultimoActivador && typeof ultimoActivador.focus === "function") {
      ultimoActivador.focus({ preventScroll: true });
      ultimoActivador = null;
    }
  }

  document.addEventListener("click", (evento) => {
    const abrir = evento.target.closest("[data-abrir]");
    if (abrir) {
      evento.preventDefault();
      abrirVentana(abrir.getAttribute("data-abrir"), abrir);
      return;
    }

    const aceptar = evento.target.closest("[data-aceptar]");
    if (aceptar) {
      const mensaje = aceptar.getAttribute("data-aceptar-mensaje");
      if (mensaje) alert(mensaje);
      cerrarVentana(aceptar.closest(".ventana"));
      return;
    }

    const cerrar = evento.target.closest("[data-cerrar]");
    if (cerrar) {
      cerrarVentana(cerrar.closest(".ventana"));
      return;
    }

    if (evento.target.classList && evento.target.classList.contains("ventana")) {
      cerrarVentana(evento.target);
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key !== "Escape") return;
    const abiertas = document.querySelectorAll(".ventana.abierta");
    if (abiertas.length === 0) return;
    cerrarVentana(abiertas[abiertas.length - 1]);
  });
}
    });
  });
}
