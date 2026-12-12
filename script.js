// 1. Navegación entre las tres interfaces de segmentos
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("active");
  });
});

// 2. Segmento 1: Filtros rápidos, postulación con confirmación y control IA
function filtrarSeg1(criterio, boton) {
  document.querySelectorAll(".filter-bar .chip").forEach((c) => c.classList.remove("active"));
  boton.classList.add("active");

  document.querySelectorAll(".job-card").forEach((card) => {
    if (criterio === "todos" || card.dataset.tag.includes(criterio)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function postularRapido(boton, puesto) {
  boton.textContent = "✓ Postulación registrada";
  boton.disabled = true;
  alert(`Confirmación inmediata: Tu CV fue enviado correctamente a "${puesto}". Recibirás alertas de cada avance.`);
}

function guardarAlerta(boton) {
  boton.textContent = "🔔 Alerta activada";
}

function actualizarRutaIA() {
  const checks = document.querySelectorAll(".ai-controls input[type='checkbox']");
  const activos = Array.from(checks).filter((c) => c.checked).length;
  document.getElementById("ruta-feedback").textContent =
    `Criterios activos (${activos}/2): Sugerencias actualizadas bajo tu control.`;
}

// 3. Segmento 2: Control de privacidad y Motor IA Explicable (XAI)
function cambiarPrivacidad() {
  const isChecked = document.getElementById("privacy-toggle").checked;
  const label = document.getElementById("privacy-status");
  label.textContent = isChecked
    ? "🔒 Perfil visible solo a empresas donde postulo"
    : "🌐 Perfil visible para todos los reclutadores verificados";
}

function recalcularXAI() {
  const sal = parseInt(document.getElementById("range-sal").value, 10);
  const mod = parseInt(document.getElementById("range-mod").value, 10);
  const cre = parseInt(document.getElementById("range-cre").value, 10);

  document.getElementById("val-sal").textContent = sal + "%";
  document.getElementById("val-mod").textContent = mod + "%";
  document.getElementById("val-cre").textContent = cre + "%";

  const scoreA = Math.min(99, Math.round((cre * 0.5 + sal * 0.3 + mod * 0.2) + 45));
  const scoreB = Math.min(99, Math.round((sal * 0.5 + mod * 0.4 + cre * 0.1) + 42));

  document.getElementById("match-a").textContent = `Afinidad: ${scoreA}%`;
  document.getElementById("match-b").textContent = `Afinidad: ${scoreB}%`;
}

// 4. Segmento 3: Accesibilidad inclusiva y navegación paso a paso
let fontSizeActual = 16;
function cambiarTexto(delta) {
  fontSizeActual = delta > 0 ? Math.min(22, fontSizeActual + 2) : 16;
  document.documentElement.style.setProperty("--font-scale", fontSizeActual + "px");
}

function toggleContraste() {
  document.body.classList.toggle("high-contrast");
}

function leerPagina() {
  const texto = document.getElementById("mensaje-guia-ia").textContent;
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(texto));
  } else {
    alert("Lectura guiada: " + texto);
  }
}

let pasoActual = 1;
function moverPaso(direccion) {
  pasoActual = Math.max(1, Math.min(3, pasoActual + direccion));
  document.querySelectorAll(".step-item").forEach((el, idx) => {
    el.classList.toggle("active", idx + 1 === pasoActual);
  });

  const guia = document.getElementById("mensaje-guia-ia");
  if (pasoActual === 1) {
    guia.innerHTML = "Paso 1: Revisa tus habilidades actuales (Atención al Cliente y Control de Caja) y avanza cuando estés listo.";
  } else if (pasoActual === 2) {
    guia.innerHTML = "Paso 2: La IA encontró el puesto <strong>Soporte Operativo Digital</strong> con 88% de compatibilidad. Revisa la traducción clara abajo.";
  } else {
    guia.innerHTML = "Paso 3: Todo listo. Tus datos están protegidos y puedes confirmar tu postulación sin formularios largos.";
  }
}
