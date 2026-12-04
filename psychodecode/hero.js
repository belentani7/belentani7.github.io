/**
 * hero.js — Fondo WebGL 1 del hero, sin dependencias.
 *
 * Comportamiento:
 *   - Un solo programa y un triángulo a pantalla completa.
 *   - Se pausa fuera de pantalla, con la pestaña oculta o por decisión del usuario.
 *   - Con `prefers-reduced-motion` dibuja un único fotograma estático.
 *   - Si WebGL no está disponible (o falla el shader), deja el degradado CSS.
 *   - Gestiona `webglcontextlost` / `webglcontextrestored` reconstruyendo recursos.
 *   - DPR limitado y resolución máxima acotada para proteger la GPU.
 */

const VERTEX_SOURCE = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SOURCE = `
precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 3; i++) {
    value += amplitude * noise(p);
    p = p * 2.02 + vec2(11.7, 5.3);
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 resolution = u_resolution;
  vec2 uv = (gl_FragCoord.xy - 0.5 * resolution) / min(resolution.x, resolution.y);
  float t = u_time;

  vec2 p = uv * 1.25;
  p += 0.12 * vec2(sin(t * 0.18), cos(t * 0.15));

  float n1 = fbm(p * 1.6 + vec2(t * 0.05, -t * 0.04));
  float n2 = fbm(p * 2.8 - vec2(t * 0.07, t * 0.03) + n1);
  float flow = smoothstep(0.25, 0.95, n1 * 0.65 + n2 * 0.55);

  vec3 deep = vec3(0.02, 0.03, 0.09);
  vec3 indigo = vec3(0.22, 0.20, 0.75);
  vec3 violet = vec3(0.55, 0.30, 0.92);
  vec3 sky = vec3(0.05, 0.55, 0.85);

  vec3 color = mix(deep, indigo, flow);
  color = mix(color, violet, smoothstep(0.45, 1.0, n2) * 0.55);
  color = mix(color, sky, smoothstep(0.55, 1.0, n1 * n2) * 0.35);

  vec2 pointer = u_pointer * 1.6 - 0.8;
  float glow = 0.16 / (0.6 + length(uv - pointer));
  color += glow * vec3(0.30, 0.32, 0.85) * 0.35;

  float vignette = 1.0 - 0.55 * dot(uv, uv);
  color *= clamp(vignette, 0.0, 1.0);

  // Grano muy leve para evitar banding; determinista por píxel y tiempo.
  color += (hash(gl_FragCoord.xy + t) - 0.5) * 0.012;

  gl_FragColor = vec4(color, 1.0);
}
`;

const MAX_FPS = 30;
const FRAME_INTERVAL = 1000 / MAX_FPS;

const reduceMotionQuery = window.matchMedia
  ? window.matchMedia("(prefers-reduced-motion: reduce)")
  : null;
const finePointerQuery = window.matchMedia
  ? window.matchMedia("(pointer: fine)")
  : null;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn("hero.js: shader no compilado:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SOURCE);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SOURCE);
  if (!vertex || !fragment) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    return null;
  }
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("hero.js: programa no enlazado:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

/**
 * Inicializa el fondo del hero.
 * @returns {{destroy: () => void} | null}
 */
export function initHeroShader(options = {}) {
  const canvas = document.getElementById(options.canvasId ?? "hero-canvas");
  const wrapper = document.getElementById(options.wrapperId ?? "hero-canvas-wrapper");
  const toggle = document.getElementById(options.toggleId ?? "motion-toggle");
  if (!(canvas instanceof HTMLCanvasElement) || !wrapper) return null;

  let gl = null;
  try {
    gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      failIfMajorPerformanceCaveat: true,
    });
  } catch (error) {
    gl = null;
  }

  const setFallback = () => {
    wrapper.classList.add("is-fallback");
    canvas.classList.remove("is-ready");
    canvas.hidden = true;
    if (toggle) toggle.hidden = true;
  };

  if (!gl) {
    setFallback();
    return null;
  }

  let program = null;
  let buffer = null;
  let locations = null;
  let rafId = 0;
  let lost = false;
  let visible = true;
  let userPaused = false;
  let elapsed = 0;
  let previousTime = 0;
  let pointer = { x: 0.5, y: 0.5 };
  let targetPointer = { x: 0.5, y: 0.5 };
  let lastWidth = 0;
  let lastHeight = 0;
  let lastFrame = 0;
  let softwareRenderer = false;

  const prefersReducedMotion = () => Boolean(reduceMotionQuery?.matches);

  // En renderizadores software (SwiftShader, llvmpipe, Basic Render) un shader a
  // pantalla completa consume CPU: se muestra un fotograma estático y se oculta
  // el control de animación. En GPU real se anima a 30 fps.
  function detectSoftwareRenderer(context) {
    try {
      const info = context.getExtension("WEBGL_debug_renderer_info");
      const renderer = info
        ? context.getParameter(info.UNMASKED_RENDERER_WEBGL)
        : context.getParameter(context.RENDERER);
      return /swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i.test(
        String(renderer ?? ""),
      );
    } catch {
      return false;
    }
  }

  softwareRenderer = detectSoftwareRenderer(gl);

  function buildResources() {
    releaseResources();
    program = createProgram(gl);
    if (!program) return false;
    buffer = gl.createBuffer();
    if (!buffer) return false;

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const positionLocation = gl.getAttribLocation(program, "a_position");
    if (positionLocation < 0) return false;
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    locations = {
      resolution: gl.getUniformLocation(program, "u_resolution"),
      time: gl.getUniformLocation(program, "u_time"),
      pointer: gl.getUniformLocation(program, "u_pointer"),
    };
    gl.useProgram(program);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    return true;
  }

  function releaseResources() {
    if (program) gl.deleteProgram(program);
    if (buffer) gl.deleteBuffer(buffer);
    program = null;
    buffer = null;
    locations = null;
  }

  function pixelRatio() {
    const device = window.devicePixelRatio || 1;
    const mobile = window.innerWidth < 768;
    const scale = mobile ? 0.6 : 0.8;
    return Math.min(device, mobile ? 1 : 1.35) * scale;
  }

  function resize() {
    if (lost) return;
    const ratio = pixelRatio();
    const width = Math.min(Math.round(canvas.clientWidth * ratio), 1800);
    const height = Math.min(Math.round(canvas.clientHeight * ratio), 1800);
    if (!width || !height) return;
    if (width === lastWidth && height === lastHeight) return;
    lastWidth = width;
    lastHeight = height;
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
  }

  function draw() {
    if (lost || !program || !locations) return;
    gl.useProgram(program);
    gl.uniform2f(locations.resolution, canvas.width, canvas.height);
    gl.uniform1f(locations.time, elapsed);
    gl.uniform2f(locations.pointer, pointer.x, pointer.y);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  function shouldAnimate() {
    return (
      !lost &&
      !userPaused &&
      visible &&
      !document.hidden &&
      !prefersReducedMotion() &&
      !softwareRenderer
    );
  }

  function tick(now) {
    rafId = 0;
    if (!shouldAnimate()) return;
    if (now - lastFrame < FRAME_INTERVAL - 1) {
      rafId = window.requestAnimationFrame(tick);
      return;
    }
    if (lastFrame) {
      elapsed += Math.min((now - lastFrame) / 1000, 0.1);
    }
    lastFrame = now;
    // Suavizado del puntero para que el parallax no sea nervioso.
    pointer.x += (targetPointer.x - pointer.x) * 0.06;
    pointer.y += (targetPointer.y - pointer.y) * 0.06;
    draw();
    rafId = window.requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    previousTime = 0;
    lastFrame = 0;
  }

  function update() {
    stopLoop();
    if (lost) return;
    canvas.classList.add("is-ready");

    if (!shouldAnimate()) {
      draw();
      return;
    }

    if (toggle) toggle.hidden = false;
    rafId = window.requestAnimationFrame(tick);
  }

  function updateToggle() {
    if (!toggle) return;
    if (prefersReducedMotion() || softwareRenderer) {
      toggle.hidden = true;
      return;
    }
    toggle.hidden = false;
    toggle.setAttribute("aria-pressed", String(userPaused));
    toggle.textContent = userPaused ? "Reanudar animación" : "Pausar animación";
  }

  function handlePointer(event) {
    if (finePointerQuery && !finePointerQuery.matches) return;
    targetPointer.x = Math.min(Math.max(event.clientX / window.innerWidth, 0), 1);
    targetPointer.y = Math.min(Math.max(1 - event.clientY / window.innerHeight, 0), 1);
  }

  function handleContextLost(event) {
    event.preventDefault();
    lost = true;
    stopLoop();
    releaseResources();
  }

  function handleContextRestored() {
    lost = false;
    lastWidth = 0;
    lastHeight = 0;
    if (!buildResources()) {
      setFallback();
      return;
    }
    resize();
    update();
  }

  function handleVisibility() {
    if (document.hidden) {
      stopLoop();
    } else {
      update();
    }
  }

  function handleMotionChange() {
    updateToggle();
    update();
  }

  function handleToggle() {
    userPaused = !userPaused;
    updateToggle();
    update();
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(userPaused));
    }
  }

  if (!buildResources()) {
    setFallback();
    return null;
  }

  resize();
  updateToggle();
  update();

  const handleResize = () => {
    resize();
    update();
  };

  canvas.addEventListener("webglcontextlost", handleContextLost, false);
  canvas.addEventListener("webglcontextrestored", handleContextRestored, false);
  document.addEventListener("visibilitychange", handleVisibility);
  window.addEventListener("resize", handleResize);
  window.addEventListener("pointermove", handlePointer, { passive: true });
  reduceMotionQuery?.addEventListener?.("change", handleMotionChange);
  toggle?.addEventListener("click", handleToggle);

  let observer = null;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible = entry.isIntersecting;
        update();
      },
      { threshold: 0.05 },
    );
    observer.observe(wrapper);
  }

  let resizeObserver = null;
  if ("ResizeObserver" in window) {
    resizeObserver = new ResizeObserver(() => {
      resize();
      update();
    });
    resizeObserver.observe(wrapper);
  }

  return {
    destroy() {
      stopLoop();
      observer?.disconnect();
      resizeObserver?.disconnect();
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointer);
      reduceMotionQuery?.removeEventListener?.("change", handleMotionChange);
      toggle?.removeEventListener("click", handleToggle);
      releaseResources();
      const extension = gl.getExtension("WEBGL_lose_context");
      extension?.loseContext();
    },
  };
}
