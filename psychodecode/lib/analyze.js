/**
 * lib/analyze.js — Analizador de conversaciones en el navegador.
 *
 * Réplica en JavaScript del núcleo heurístico de `psychodecode.py` (esquema
 * 2.0): mismo parseo, mismos marcadores y mismas fórmulas. El motor Python es
 * la referencia; `scripts/check_parity.mjs` verifica que ambos coinciden en
 * recuentos, intensidad, roles y temas sobre un corpus de prueba.
 *
 * Todo se ejecuta en local: no hay red, ni almacenamiento, ni telemetría.
 */

export const SCHEMA_VERSION = "2.0";
export const MAX_MESSAGES = 5000;

const WHATSAPP_RE =
  /^\[?(\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?)\]?\s*(?:-\s*)?([^:]{1,60}?):\s*(.*)$/;
const WHATSAPP_SYSTEM_RE =
  /^\[?\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4},?\s+\d{1,2}:\d{2}(?::\d{2})?\]?\s*(?:-\s*)?/;
const SMS_RE = /^([^:]{1,60}?):\s*(.+)$/;
const SCHEME_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//;
const DIGITS_ONLY_RE = /^[\d\s.,/-]+$/;

const SPEAKER_BLOCKLIST = new Set([
  "nota", "notas", "aviso", "ejemplo", "resumen", "tema", "fecha", "asunto",
  "titulo", "observacion", "observaciones", "paso", "respuesta", "pregunta",
  "contexto", "objetivo", "conclusion", "advertencia", "importante", "ojo",
  "pd", "p.d.", "hora", "lugar", "descripcion", "introduccion", "info",
  "informacion", "fuente", "referencia", "cita", "cliente", "servidor", "error",
  "warning", "debug", "traceback", "http", "https", "ftp", "mailto", "file",
  "nombre", "apellidos", "telefono", "email", "correo", "dni",
]);

const CONFLICT_PATTERNS = {
  mentira: /\bmentiras?\b/g,
  insulto: /\b(?:loco|loca|locos|locas|idiota|imbecil|estupid[oa])\b/g,
  prueba: /\bpruebas?\b/g,
  denuncia: /\bdenunci\w*/g,
  abuso: /\babuso\w*/g,
  culpa: /\bculp\w*/g,
  policia: /\bpolic\w*/g,
  robo: /\brob(?:o|as?|ar|aron|aba|ando|ado|e|emos)\b/g,
  manipulacion: /\bmanipul\w*/g,
  rabia: /\brabia\b/g,
  grito: /\bgrit\w*/g,
  amenaza: /\bamenaz\w*/g,
};

const SUPPORT_PATTERNS = {
  "te quiero": /\bte quiero\b/g,
  gracias: /\bgracias\b/g,
  ayuda: /\bayud\w*/g,
  apoyo: /\bapoy\w*/g,
  amistad: /\bamig[oa]s?\b/g,
  beso: /\bbes(?:o|os|ito|itos)\b/g,
  beijo: /\bbeijos?\b/g,
  carino: /\bcarino\b/g,
  perdon: /\bperdon\w*/g,
  abrazo: /\babraz\w*/g,
};

const IMPERATIVE_RE =
  /\b(?:ven|vete|haz|manda|deja|para|escucha|calla|sube|dime|dame|llama|responde|espera|basta|callate)\b/g;

const THEME_PATTERNS = {
  "dinero / deuda":
    /\b(?:dinero|deudas?|pagar|pago|prestamo|emprestito|factura|nomina|banco|transferencia|euros?|cuenta)\b/g,
  "afecto / vinculo":
    /\b(?:amor|besos?|beijos?|carino|princesa|amig[oa]s?|abrazos?|te quiero|querida|querido)\b/g,
  "trabajo / tramites":
    /\b(?:trabajo|empresa|jefe|turno|contrato|hacienda|sepe|sociedad|curro|oficina|entrevista|despido)\b/g,
  "ansiedad / regulacion":
    /\b(?:ansiedad|ansios[oa]|miedo|dormir|duermo|insomnio|respiro|respirar|agobio|angustia|cabeza)\b/g,
  "espacio / presencia":
    /\b(?:casa|puerta|piso|habitacion|visita|vernos|quedamos|quedada|salir|llego|llegada)\b/g,
  salud: /\b(?:medico|medica|hospital|medicacion|terapia|psicolog\w*|salud)\b/g,
};

const PII_PATTERNS = {
  correos: /\b[\w.+-]+@[\w-]+\.[\w.-]{2,}\b/g,
  telefonos: /(?<![\w.])(?:\+\d{1,3}[\s.-]?)?(?:\d[\s.-]?){8,14}\d(?![\w.])/g,
  urls: /\b(?:https?:\/\/|www\.)\S+/gi,
  iban: /\b[A-Z]{2}\d{2}[A-Z0-9]{10,30}\b/g,
  documentos: /\b(?:\d{8}[A-Z]|[XYZ]\d{7}[A-Z])\b/g,
};

const REPEAT_CAP = 3;
const EXCERPT = 180;
const ROLE = {
  noData: "sin datos suficientes",
  support: "apoyo / validación",
  direct: "confrontación directa",
  conflict: "confrontación",
  questions: "exploración / preguntas",
  dominant: "participación predominante",
  long: "mensajes extensos",
  neutral: "participación neutra",
};

/** Limpia Unicode y caracteres de control. */
export function cleanText(value) {
  return String(value)
    .normalize("NFC")
    .replace(/[\uFEFF\u200b\u200e]/g, "")
    .replace(/[\u202f\u00a0]/g, " ")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
}

/** Nombre normalizado: sin espacios sobrantes. */
export function normalizeName(name) {
  return cleanText(name).replace(/\s+/g, " ").trim();
}

/** Minúsculas sin diacríticos, para comparar marcadores. */
export function foldText(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function isGenericSpeaker(candidate) {
  const name = candidate.trim();
  if (!name || name.split(/\s+/).length > 6) return false;
  if (SPEAKER_BLOCKLIST.has(name.toLowerCase().replace(/^[ .:]+|[ .:]+$/g, ""))) return false;
  if (DIGITS_ONLY_RE.test(name) || SCHEME_RE.test(name)) return false;
  if (/[[\]{}=<>|\\/]/.test(name)) return false;
  if (name.includes("@") && !name.includes(" ")) return false;
  return true;
}

/**
 * Convierte texto en mensajes.
 * @param {string} text
 * @param {{maxMessages?: number}} [options]
 * @returns {{speaker: string, text: string, timestamp: string|null}[]}
 */
export function parseConversation(text, options = {}) {
  const maxMessages = options.maxMessages ?? MAX_MESSAGES;
  const messages = [];
  let current = null;

  for (const rawLine of cleanText(text).split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    const whatsapp = line.match(WHATSAPP_RE);
    if (whatsapp) {
      if (current && current.text.trim()) messages.push(current);
      current = {
        speaker: normalizeName(whatsapp[3]),
        text: whatsapp[4].trim(),
        timestamp: `${whatsapp[1]} ${whatsapp[2]}`,
      };
      continue;
    }

    if (WHATSAPP_SYSTEM_RE.test(line)) continue;

    const generic = line.match(SMS_RE);
    if (generic && isGenericSpeaker(generic[1])) {
      if (current && current.text.trim()) messages.push(current);
      current = { speaker: normalizeName(generic[1]), text: generic[2].trim(), timestamp: null };
      continue;
    }

    if (current === null) {
      current = { speaker: "Unknown", text: line, timestamp: null };
    } else {
      current.text = `${current.text} ${line}`.trim();
    }

    if (messages.length >= maxMessages) break;
  }

  if (current && current.text.trim()) messages.push(current);
  return messages.slice(0, maxMessages);
}

/** Participantes ordenados por volumen (empates alfabéticos). */
export function detectParticipants(messages) {
  const counts = new Map();
  for (const message of messages) {
    const name = normalizeName(message.speaker);
    if (!name || name === "Unknown") continue;
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0].toLowerCase() < b[0].toLowerCase() ? -1 : 1))
    .map(([name]) => name);
}

function countPatterns(folded, patterns) {
  let total = 0;
  for (const pattern of Object.values(patterns)) {
    pattern.lastIndex = 0;
    const hits = folded.match(pattern)?.length ?? 0;
    total += Math.min(hits, REPEAT_CAP);
  }
  return total;
}

function hasPattern(folded, patterns) {
  return Object.values(patterns).some((pattern) => {
    pattern.lastIndex = 0;
    return pattern.test(folded);
  });
}

function excerpt(text, limit = EXCERPT) {
  const collapsed = String(text).replace(/\s+/g, " ").trim();
  return collapsed.length <= limit ? collapsed : `${collapsed.slice(0, limit - 1).trimEnd()}…`;
}

/** Cuenta posibles datos personales sin devolver valores. */
export function detectPii(texts) {
  const counts = Object.fromEntries(Object.keys(PII_PATTERNS).map((key) => [key, 0]));
  for (const text of texts) {
    for (const [name, pattern] of Object.entries(PII_PATTERNS)) {
      pattern.lastIndex = 0;
      counts[name] += text.match(pattern)?.length ?? 0;
    }
  }
  return counts;
}

/** Sustituye datos personales por etiquetas. */
export function redactPii(text) {
  let output = String(text);
  for (const [name, pattern] of Object.entries(PII_PATTERNS)) {
    pattern.lastIndex = 0;
    output = output.replace(pattern, `[${name}]`);
  }
  return output;
}

function dissonanceLevel(score) {
  // Mismos umbrales que el motor Python (ver README).
  if (score >= 70) return "alta";
  if (score >= 40) return "media";
  return "baja";
}

function roleFor(item, totalMessages) {
  if (item.messages === 0) return ROLE.noData;
  if (item.support >= 2 && item.support >= item.conflicts * 2) return ROLE.support;
  if (item.conflicts >= 2 && item.imperatives >= 2) return ROLE.direct;
  if (item.conflicts >= 3) return ROLE.conflict;
  if (item.questions >= 3 && item.questions >= item.messages * 0.3) return ROLE.questions;
  const share = totalMessages ? item.messages / totalMessages : 0;
  if (share >= 0.6 && item.messages >= 5) return ROLE.dominant;
  if (item.messages > 0 && item.words / item.messages >= 35) return ROLE.long;
  return ROLE.neutral;
}

function patternsWithEvidence(messages, metrics, redact) {
  const total = Object.values(metrics).reduce((sum, item) => sum + item.messages, 0) || 1;
  const findings = [];

  const add = (patron, item, occurrences, confidence, predicate) => {
    const evidence = [];
    for (const message of messages) {
      if (normalizeName(message.speaker) !== item.name) continue;
      if (predicate && !predicate(foldText(message.text))) continue;
      const text = excerpt(message.text);
      evidence.push({
        timestamp: message.timestamp,
        texto: redact ? redactPii(text) : text,
      });
      if (evidence.length >= 2) break;
    }
    findings.push({ patron, participante: item.name, ocurrencias: occurrences, confianza: confidence, evidencia: evidence });
  };

  for (const item of Object.values(metrics)) {
    if (item.conflicts >= 2) {
      add("marcadores de conflicto", item, item.conflicts, item.conflicts >= 4 ? "media" : "baja", (folded) => hasPattern(folded, CONFLICT_PATTERNS));
    }
    if (item.support >= 2) {
      add("marcadores de apoyo", item, item.support, item.support >= 4 ? "media" : "baja", (folded) => hasPattern(folded, SUPPORT_PATTERNS));
    }
    if (item.imperatives >= 3) {
      add("instrucciones / imperativos", item, item.imperatives, item.imperatives >= 6 ? "media" : "baja", (folded) => {
        IMPERATIVE_RE.lastIndex = 0;
        return IMPERATIVE_RE.test(folded);
      });
    }
    if (item.messages >= 5 && item.messages / total >= 0.6) {
      add("predominio de volumen", item, item.messages, "media", () => true);
    }
  }

  findings.sort((a, b) => b.ocurrencias - a.ocurrencias || (a.participante < b.participante ? -1 : a.participante > b.participante ? 1 : 0));
  return findings;
}

/**
 * Analiza una conversación en local.
 * @param {string} text
 * @param {{redact?: boolean, maxMessages?: number}} [options]
 */
export function analyzeConversation(text, options = {}) {
  const redact = Boolean(options.redact);
  const messages = parseConversation(text, { maxMessages: options.maxMessages });
  const participants = detectParticipants(messages);
  const metrics = {};

  for (const message of messages) {
    const name = normalizeName(message.speaker);
    if (!name || name === "Unknown") continue;
    metrics[name] ??= { name, messages: 0, words: 0, questions: 0, imperatives: 0, conflicts: 0, support: 0 };
    const item = metrics[name];
    const folded = foldText(message.text);
    item.messages += 1;
    item.words += (message.text.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []).length;
    item.questions += (message.text.match(/\?/g) ?? []).length;
    IMPERATIVE_RE.lastIndex = 0;
    item.imperatives += (folded.match(IMPERATIVE_RE) ?? []).length;
    item.conflicts += countPatterns(folded, CONFLICT_PATTERNS);
    item.support += countPatterns(folded, SUPPORT_PATTERNS);
  }

  const ordered = [...participants.filter((name) => metrics[name]), ...Object.keys(metrics).filter((name) => !participants.includes(name))];
  const totalMessages = messages.length;
  const unknownMessages = messages.filter((message) => normalizeName(message.speaker) === "Unknown").length;
  const timestamps = messages.filter((message) => message.timestamp).map((message) => message.timestamp);

  const roles = {};
  const intensity = {};
  const dissonance = {};
  const detail = {};
  for (const name of ordered) {
    const item = metrics[name];
    intensity[name] = Math.max(0, Math.min(100, item.conflicts * 14 + item.imperatives * 5 + item.questions * 2));
    roles[name] = roleFor(item, totalMessages);
    dissonance[name] = dissonanceLevel(intensity[name]);
    detail[name] = {
      mensajes: item.messages,
      palabras: item.words,
      preguntas: item.questions,
      imperativos: item.imperatives,
      marcadores_conflicto: item.conflicts,
      marcadores_apoyo: item.support,
      densidad_conflicto_por_100_palabras: item.words ? Math.round((item.conflicts * 1000) / item.words) / 10 : 0,
      palabras_por_mensaje: item.messages ? Math.round((item.words * 10) / item.messages) / 10 : 0,
    };
  }

  const themeCounts = new Map();
  const themesDetail = {};
  for (const message of messages) {
    const folded = foldText(message.text);
    const speaker = normalizeName(message.speaker);
    for (const [theme, pattern] of Object.entries(THEME_PATTERNS)) {
      pattern.lastIndex = 0;
      if (!pattern.test(folded)) continue;
      themeCounts.set(theme, (themeCounts.get(theme) ?? 0) + 1);
      themesDetail[theme] ??= { mensajes: 0, participantes: {} };
      themesDetail[theme].mensajes += 1;
      if (speaker !== "Unknown") {
        themesDetail[theme].participantes[speaker] = (themesDetail[theme].participantes[speaker] ?? 0) + 1;
      }
    }
  }
  const themes = [...themeCounts.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(([theme]) => theme);

  const sufficient = totalMessages >= 3 && ordered.length >= 2;
  const patterns = patternsWithEvidence(messages, metrics, redact);
  const pii = detectPii(messages.map((message) => message.text));
  const warnings = [];
  if (unknownMessages) warnings.push(`${unknownMessages} línea(s) sin interlocutor reconocible se agruparon como «Unknown».`);
  if (!sufficient) warnings.push("Datos insuficientes: se necesitan ≥2 participantes y ≥3 mensajes.");
  if (ordered.length > 8) warnings.push(`${ordered.length} participantes detectados; el informe destaca los 8 primeros.`);
  if (Object.values(pii).some(Boolean)) warnings.push("Se han detectado posibles datos personales. Activa «Ocultar datos» para sustituirlos en las citas.");

  const topVolume = ordered.reduce((best, name) => (!best || metrics[name].messages > metrics[best].messages ? name : best), null);
  const totalConflicts = Object.values(detail).reduce((sum, item) => sum + item.marcadores_conflicto, 0);
  const totalSupport = Object.values(detail).reduce((sum, item) => sum + item.marcadores_apoyo, 0);
  const maxIntensity = intensity ? Math.max(...Object.values(intensity)) : 0;

  const plural = (count, singular, pluralForm) => `${count} ${count === 1 ? singular : pluralForm}`;
  let summary;
  if (!sufficient) {
    summary = `Datos insuficientes: ${plural(totalMessages, "mensaje", "mensajes")} y ${plural(ordered.length, "participante", "participantes")}. Se necesitan al menos 2 participantes y 3 mensajes para comparar patrones.`;
  } else {
    const themeText = themes.length
      ? `El tema más frecuente es «${themes[0]}», presente en ${plural(themesDetail[themes[0]].mensajes, "mensaje", "mensajes")}.`
      : "No se han detectado los temas predefinidos en el texto.";
    const volumeText = topVolume ? `${topVolume} concentra el ${Math.round((metrics[topVolume].messages * 100) / totalMessages)}% de los mensajes.` : "";
    summary = [
      `Se analizaron ${totalMessages} mensajes de ${ordered.length} participantes.`,
      themeText,
      volumeText,
      `Se registraron ${plural(totalConflicts, "marcador de conflicto", "marcadores de conflicto")} y ${plural(totalSupport, "marcador de apoyo", "marcadores de apoyo")}; la intensidad máxima es ${maxIntensity}/100.`,
      "Son indicadores textuales: no permiten inferir intenciones ni diagnosticar.",
    ].filter(Boolean).join(" ");
  }

  return {
    schema_version: SCHEMA_VERSION,
    motor: "local (navegador)",
    stats: {
      message_count: totalMessages,
      participant_count: ordered.length,
      word_count: Object.values(metrics).reduce((sum, item) => sum + item.words, 0),
      unknown_messages: unknownMessages,
      span: { inicio: timestamps[0] ?? null, fin: timestamps.at(-1) ?? null },
      insufficient_data: !sufficient,
    },
    roles,
    intensidad_conflicto: intensity,
    disonancia: dissonance,
    temas: themes,
    temas_detalle: themesDetail,
    patrones_observables: patterns,
    metricas: detail,
    resumen: summary,
    timeline: messages.slice(0, 250).map((message) => ({
      timestamp: message.timestamp,
      speaker: message.speaker,
      text: redact ? redactPii(message.text.slice(0, 200)) : message.text.slice(0, 200),
    })),
    pii,
    advertencias: warnings,
  };
}

export { CONFLICT_PATTERNS, SUPPORT_PATTERNS, THEME_PATTERNS, PII_PATTERNS };
