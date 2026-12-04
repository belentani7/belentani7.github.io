/**
 * app.js — Cableado de la página: hero WebGL + demo de análisis local.
 *
 * La demo nunca envía datos: todo ocurre en esta pestaña. El HTML se construye
 * con APIs del DOM y `textContent`, nunca con `innerHTML`, para que el texto del
 * usuario no pueda inyectar marcado.
 */
import { analyzeConversation } from "./lib/analyze.js";
import { initHeroShader } from "./hero.js";

const MAX_TEXT_BYTES = 2 * 1024 * 1024;

initHeroShader();

const form = document.getElementById("demo-form");
const textarea = document.getElementById("conversation");
const output = document.getElementById("demo-output");
const status = document.getElementById("demo-status");
const errorBox = document.getElementById("demo-error");
const copyButton = document.getElementById("copy-json");
const sampleButton = document.getElementById("load-sample");
const redactInput = document.getElementById("redact");

let lastAnalysis = null;
let copiedTimer = 0;

const sample = textarea ? textarea.defaultValue : "";

function el(tag, options = {}, children = []) {
  const node = document.createElement(tag);
  if (options.className) node.className = options.className;
  if (options.text !== undefined) node.textContent = String(options.text);
  if (options.attrs) {
    for (const [key, value] of Object.entries(options.attrs)) {
      node.setAttribute(key, String(value));
    }
  }
  for (const child of children) {
    if (child !== null && child !== undefined) node.append(child);
  }
  return node;
}

function section(title, children, emptyText) {
  const wrapper = el("section", { className: "result-section" }, [
    el("h3", { text: title }),
  ]);
  const hasContent = children.length > 0;
  if (hasContent) {
    for (const child of children) wrapper.append(child);
  } else if (emptyText) {
    wrapper.append(el("p", { className: "placeholder", text: emptyText }));
  }
  return wrapper;
}

function renderChips(analysis) {
  const { message_count: messages, participant_count: participants } = analysis.stats;
  return el("div", { className: "result-head" }, [
    el("span", { className: "chip" }, [
      el("strong", { text: messages }),
      el("span", { text: messages === 1 ? "mensaje" : "mensajes" }),
    ]),
    el("span", { className: "chip" }, [
      el("strong", { text: participants }),
      el("span", { text: participants === 1 ? "participante" : "participantes" }),
    ]),
    el("span", { className: "chip" }, [
      el("strong", { text: analysis.temas.length }),
      el("span", { text: analysis.temas.length === 1 ? "tema" : "temas" }),
    ]),
  ]);
}

function renderBars(analysis) {
  return Object.entries(analysis.intensidad_conflicto).map(([name, score]) => {
    const fill = el("div", { className: "bar-fill" });
    fill.style.width = `${Math.max(0, Math.min(100, Number(score) || 0))}%`;
    return el("div", { className: "bar-row" }, [
      el("span", { className: "bar-label", text: name }),
      el("div", {
        className: "bar-track",
        attrs: {
          role: "img",
          "aria-label": `${name}: intensidad de conflicto ${score} de 100`,
        },
      }, [fill]),
      el("span", { className: "bar-value", text: `${score}/100` }),
    ]);
  });
}

function renderRoles(analysis) {
  return Object.entries(analysis.roles).map(([name, role]) =>
    el("li", {}, [
      el("span", { text: name }),
      el("span", { text: role }),
    ]),
  );
}

function renderThemes(analysis) {
  return analysis.temas.map((theme) => {
    const detail = analysis.temas_detalle?.[theme];
    const count = detail?.mensajes ?? 0;
    return el("li", {}, [
      el("span", { text: theme }),
      el("span", { text: `${count} mensaje${count === 1 ? "" : "s"}` }),
    ]);
  });
}

function renderEvidence(analysis) {
  const findings = analysis.patrones_observables.slice(0, 4);
  return findings.map((finding) => {
    const quote = finding.evidencia?.[0];
    if (!quote) return null;
    const caption = [
      finding.patron,
      finding.participante,
      `confianza ${finding.confianza}`,
    ]
      .filter(Boolean)
      .join(" · ");
    return el("figure", { className: "quote" }, [
      el("blockquote", { text: `«${quote.texto}»` }),
      el("figcaption", { text: caption }),
    ]);
  }).filter(Boolean);
}

function renderWarnings(analysis) {
  return analysis.advertencias.map((warning) => el("li", { text: warning }));
}

function render(analysis) {
  const fragment = document.createDocumentFragment();
  fragment.append(renderChips(analysis));
  fragment.append(el("p", { className: "result-summary", text: analysis.resumen }));

  if (analysis.stats.insufficient_data) {
    fragment.append(
      el("p", {
        className: "notice",
        text:
          "El texto no reúne el mínimo de 2 participantes y 3 mensajes; las métricas " +
          "son solo informativas.",
      }),
    );
  }

  fragment.append(
    section(
      "Intensidad de conflicto (0-100)",
      Object.keys(analysis.intensidad_conflicto).length ? renderBars(analysis) : [],
      "Sin datos de participantes.",
    ),
  );
  fragment.append(
    section(
      "Roles observados",
      Object.keys(analysis.roles).length ? [el("ul", { className: "role-list" }, renderRoles(analysis))] : [],
      "Sin participantes reconocidos.",
    ),
  );
  fragment.append(
    section(
      "Temas recurrentes",
      analysis.temas.length ? [el("ul", { className: "theme-list" }, renderThemes(analysis))] : [],
      "No se han detectado los temas predefinidos.",
    ),
  );
  const evidence = renderEvidence(analysis);
  fragment.append(
    section(
      "Evidencia",
      evidence,
      "No hay patrones con evidencia suficiente.",
    ),
  );
  if (analysis.advertencias.length) {
    fragment.append(
      section("Advertencias", [el("ul", { className: "warning-list" }, renderWarnings(analysis))]),
    );
  }

  fragment.append(
    el("p", {
      className: "help",
      text:
        "Procesado en tu navegador. Los roles e intensidades son etiquetas heurísticas, " +
        "no diagnósticos. Usa «Copiar JSON» si quieres revisar los datos completos.",
    }),
  );

  output.replaceChildren(fragment);
}

function showError(message) {
  if (!errorBox) return;
  errorBox.textContent = message;
  errorBox.hidden = false;
  textarea?.setAttribute("aria-invalid", "true");
  if (status) status.textContent = "";
}

function clearError() {
  if (!errorBox) return;
  errorBox.hidden = true;
  errorBox.textContent = "";
  textarea?.removeAttribute("aria-invalid");
}

function analyzeCurrentInput() {
  if (!textarea) return;
  const text = textarea.value;
  if (!text.trim()) {
    showError("Escribe al menos un mensaje con el formato «Nombre: mensaje».");
    textarea.focus();
    return;
  }
  if (new Blob([text]).size > MAX_TEXT_BYTES) {
    showError("El texto supera 2 MB. Divide la conversación en partes más pequeñas.");
    return;
  }

  try {
    const analysis = analyzeConversation(text, { redact: Boolean(redactInput?.checked) });
    if (!analysis.stats.message_count) {
      showError(
        "No se ha reconocido ningún mensaje. Usa líneas «Nombre: mensaje» o una exportación de WhatsApp.",
      );
      return;
    }
    clearError();
    lastAnalysis = analysis;
    render(analysis);
    if (copyButton) copyButton.disabled = false;
    if (status) {
      status.textContent =
        `Análisis listo: ${analysis.stats.message_count} mensajes, ` +
        `${analysis.stats.participant_count} participantes, ` +
        `${analysis.temas.length} temas detectados.`;
    }
  } catch (error) {
    console.error(error);
    showError("No se pudo analizar el texto. Revisa el formato e inténtalo de nuevo.");
  }
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  analyzeCurrentInput();
});

sampleButton?.addEventListener("click", () => {
  if (!textarea) return;
  textarea.value = sample;
  clearError();
  textarea.focus();
  analyzeCurrentInput();
});

redactInput?.addEventListener("change", () => {
  if (lastAnalysis) analyzeCurrentInput();
});

textarea?.addEventListener("input", () => {
  if (errorBox && !errorBox.hidden) clearError();
});

textarea?.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault();
    analyzeCurrentInput();
  }
});

copyButton?.addEventListener("click", async () => {
  if (!lastAnalysis) return;
  const payload = JSON.stringify(lastAnalysis, null, 2);
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Portapapeles no disponible");
    await navigator.clipboard.writeText(payload);
    copyButton.textContent = "Copiado";
    window.clearTimeout(copiedTimer);
    copiedTimer = window.setTimeout(() => {
      copyButton.textContent = "Copiar JSON";
    }, 2200);
  } catch (error) {
    showError("El navegador bloqueó el portapapeles. Selecciona el texto o usa el CLI.");
  }
});
