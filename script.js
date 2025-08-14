// --- Configuración editable ---
// Cambia este valor por la URL del desplegable de tu Google Apps Script (Web App)
const APPS_SCRIPT_WEBAPP_URL = "YOUR_APPS_SCRIPT_WEB_APP_URL";
// Correo de contacto (para fallback 'mailto')
const RSVP_EMAIL = "familia@example.com";

// --- Añadir a Google Calendar (enlace dinámico) ---
(function setupCalendarLinks() {
  const title = encodeURIComponent("Bar Mitzvá de Martín");
  // Ajusta fecha/hora local. Formato: YYYYMMDDTHHMMSSZ (UTC) o YYYYMMDDTHHMMSS (local, sin Z) con &ctz=Time_Zone
  // Aquí usamos zona horaria "America/New_York". Cambia si corresponde.
  const start = "20250920T170000";
  const end   = "20250920T210000";
  const tz = "America/New_York";

  const details = encodeURIComponent("Ceremonia: Sinagoga Beth El, Calle Mayor 123, Ciudad.\nFiesta: Salón Los Cedros, Avenida Central 456.");
  const location = encodeURIComponent("Sinagoga Beth El, Calle Mayor 123, Ciudad");

  const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&ctz=${tz}&details=${details}&location=${location}`;

  const googleBtn = document.getElementById("add-google");
  if (googleBtn) googleBtn.href = googleUrl;
})();

// --- Fallback mailto link ---
(function setupMailto() {
  const link = document.getElementById("mailto-link");
  if (!link) return;
  link.href = `mailto:${encodeURIComponent(RSVP_EMAIL)}?subject=${encodeURIComponent("RSVP Bar Mitzvá de Martín")}`;
})();

// --- Validación y envío del formulario ---
const form = document.getElementById("rsvp-form");
const statusEl = document.getElementById("status");
const submitBtn = document.getElementById("submit-btn");

function validateField(field) {
  const container = field.closest(".field");
  if (!container) return true;

  let valid = field.checkValidity();
  if (field.type === "email") {
    valid = valid && /.+@.+\..+/.test(field.value);
  }
  container.classList.toggle("invalid", !valid);
  return valid;
}

form.addEventListener("input", (e) => {
  if (e.target.matches("input, select, textarea")) validateField(e.target);
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  statusEl.textContent = "";
  const fields = Array.from(form.querySelectorAll("input, select, textarea"));
  const allValid = fields.every(validateField);
  if (!allValid) {
    statusEl.textContent = "Revisa los campos marcados.";
    return;
  }

  const payload = {
    timestamp: new Date().toISOString(),
    nombre: form.nombre.value.trim(),
    email: form.email.value.trim(),
    asistencia: form.asistencia.value,
    acompanantes: form.acompanantes.value || "0",
    mensaje: form.mensaje.value.trim(),
    userAgent: navigator.userAgent
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";

  try {
    if (!APPS_SCRIPT_WEBAPP_URL || APPS_SCRIPT_WEBAPP_URL.includes("YOUR_APPS_SCRIPT")) {
      throw new Error("Configura APPS_SCRIPT_WEBAPP_URL en script.js");
    }
    const res = await fetch(APPS_SCRIPT_WEBAPP_URL, {
      method: "POST",
      mode: "no-cors", // Apps Script permite no-cors; para respuestas usar CORS habilitado en tu script
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    // En no-cors, no podemos leer respuesta; asumimos éxito si no hay error de red.
    form.reset();
    statusEl.textContent = "¡Gracias por confirmar! Te esperamos.";
  } catch (err) {
    console.error(err);
    statusEl.textContent = "No se pudo enviar automáticamente. Usa el enlace de correo, por favor.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Enviar confirmación";
  }
});
