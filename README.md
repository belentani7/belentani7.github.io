<!-- BIO TERMINAL GLASS GALACTICO ALIEN -->
<div align="center">

<svg width="720" height="430" viewBox="0 0 720 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Terminal glass galáctico alien de Belentani">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#04060f"/>
      <stop offset="0.5" stop-color="#0a1230"/>
      <stop offset="1" stop-color="#06041a"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#10173a" stop-opacity="0.92"/>
      <stop offset="1" stop-color="#070a1c" stop-opacity="0.96"/>
    </linearGradient>
    <linearGradient id="txt" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#34f5c5"/>
      <stop offset="1" stop-color="#7cf0ff"/>
    </linearGradient>
    <linearGradient id="glow" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5effc8"/>
      <stop offset="1" stop-color="#4fd0ff"/>
    </linearGradient>
    <filter id="blur"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="2.4"/></filter>
    <radialGradient id="star" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#9ad7ff" stop-opacity="1"/>
      <stop offset="1" stop-color="#9ad7ff" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- fondo galáctico -->
  <rect width="720" height="430" fill="url(#bg)"/>
  <circle cx="120" cy="70" r="90" fill="#3a1a6b" opacity="0.25" filter="url(#blur)"/>
  <circle cx="620" cy="360" r="110" fill="#0b4d4a" opacity="0.25" filter="url(#blur)"/>
  <circle cx="640" cy="80" r="60" fill="#2a4d8f" opacity="0.2" filter="url(#blur)"/>

  <!-- estrellas vivas -->
  <g>
    <circle cx="80" cy="120" r="1.4" fill="url(#star)"><animate attributeName="opacity" values="0.2;1;0.2" dur="3s" repeatCount="indefinite"/></circle>
    <circle cx="180" cy="50" r="1.1" fill="url(#star)"><animate attributeName="opacity" values="1;0.2;1" dur="2.4s" repeatCount="indefinite"/></circle>
    <circle cx="300" cy="90" r="1.6" fill="url(#star)"><animate attributeName="opacity" values="0.3;1;0.3" dur="2.8s" repeatCount="indefinite"/></circle>
    <circle cx="470" cy="40" r="1.2" fill="url(#star)"><animate attributeName="opacity" values="1;0.3;1" dur="3.2s" repeatCount="indefinite"/></circle>
    <circle cx="560" cy="140" r="1.3" fill="url(#star)"><animate attributeName="opacity" values="0.4;1;0.4" dur="2.6s" repeatCount="indefinite"/></circle>
    <circle cx="650" cy="220" r="1.5" fill="url(#star)"><animate attributeName="opacity" values="1;0.2;1" dur="3.4s" repeatCount="indefinite"/></circle>
    <circle cx="90" cy="330" r="1.2" fill="url(#star)"><animate attributeName="opacity" values="0.3;1;0.3" dur="2.9s" repeatCount="indefinite"/></circle>
    <circle cx="600" cy="300" r="1.1" fill="url(#star)"><animate attributeName="opacity" values="1;0.3;1" dur="2.2s" repeatCount="indefinite"/></circle>
  </g>

  <!-- halo alien -->
  <ellipse cx="360" cy="150" rx="200" ry="60" fill="#16a085" opacity="0.10" filter="url(#blur)">
    <animate attributeName="opacity" values="0.06;0.16;0.06" dur="5s" repeatCount="indefinite"/>
  </ellipse>

  <!-- terminal glass -->
  <rect x="40" y="34" width="640" height="362" rx="18" fill="url(#glass)" stroke="#2fd0b0" stroke-opacity="0.35" stroke-width="1.5"/>
  <rect x="40" y="34" width="640" height="44" rx="18" fill="#0c1230" opacity="0.6"/>
  <rect x="40" y="60" width="640" height="18" fill="#0c1230" opacity="0.6"/>

  <!-- title bar dots -->
  <circle cx="64" cy="56" r="6" fill="#ff5f57"><animate attributeName="opacity" values="1;0.4;1" dur="4s" repeatCount="indefinite"/></circle>
  <circle cx="84" cy="56" r="6" fill="#febc2e"><animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite"/></circle>
  <circle cx="104" cy="56" r="6" fill="#28c840"><animate attributeName="opacity" values="1;0.5;1" dur="3.5s" repeatCount="indefinite"/></circle>
  <text x="360" y="60" text-anchor="middle" font-family="monospace" font-size="13" fill="#5f7bb0" letter-spacing="2">~/belentani · NOIACORE Λ · TERMINAL</text>

  <!-- scanline viva -->
  <rect x="50" y="92" width="620" height="2" fill="#34f5c5" opacity="0.5">
    <animate attributeName="y" values="92;386;92" dur="6s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.5;0.15;0.5" dur="6s" repeatCount="indefinite"/>
  </rect>

  <!-- texto terminal viva (aparición escalonada) -->
  <g font-family="'Cascadia Code', 'Consolas', monospace" font-size="15">
    <text x="64" y="118" fill="url(#glow)" font-weight="bold" filter="url(#soft)">
      $ boot --identity belentani
      <animate attributeName="opacity" values="0;1" dur="0.4s" begin="0.2s" fill="freeze"/>
    </text>
    <text x="64" y="142" fill="#7cd6ff">
      [ok] shell alien cargado · glass kernel online
      <animate attributeName="opacity" values="0;1" dur="0.4s" begin="0.6s" fill="freeze"/>
    </text>
    <text x="64" y="166" fill="#9ad7ff">
      [ok] galaxia WebGL · 39 idiomas · 64 lecciones
      <animate attributeName="opacity" values="0;1" dur="0.4s" begin="1.0s" fill="freeze"/>
    </text>
    <text x="64" y="190" fill="url(#glow)" font-weight="bold" filter="url(#soft)">
      $ whoami
      <animate attributeName="opacity" values="0;1" dur="0.4s" begin="1.4s" fill="freeze"/>
    </text>
    <text x="64" y="214" fill="#34f5c5">
      Pedro Marcos Santos Belentani — BELENTANI / NOIACORE Λ
      <animate attributeName="opacity" values="0;1" dur="0.4s" begin="1.8s" fill="freeze"/>
    </text>
    <text x="64" y="238" fill="#7cd6ff">
      creador · músico · ingeniero senior · educador
      <animate attributeName="opacity" values="0;1" dur="0.4s" begin="2.2s" fill="freeze"/>
    </text>
    <text x="64" y="262" fill="url(#glow)" font-weight="bold" filter="url(#soft)">
      $ cat mission.txt
      <animate attributeName="opacity" values="0;1" dur="0.4s" begin="2.6s" fill="freeze"/>
    </text>
    <text x="64" y="286" fill="#9ad7ff">
      futuro real, no promesa. música, fantasia y código
      <animate attributeName="opacity" values="0;1" dur="0.4s" begin="3.0s" fill="freeze"/>
    </text>
    <text x="64" y="310" fill="#9ad7ff">
      inmersivo, seguro (nivel Harvard) y vivo.
      <animate attributeName="opacity" values="0;1" dur="0.4s" begin="3.4s" fill="freeze"/>
    </text>
    <text x="64" y="338" fill="url(#txt)" font-weight="bold">
      > _
      <animate attributeName="opacity" values="0;1" dur="0.3s" begin="3.8s" fill="freeze"/>
    </text>
  </g>

  <!-- cursor vivo -->
  <rect x="64" y="322" width="14" height="18" fill="#34f5c5">
    <animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite"/>
  </rect>

  <!-- pie alien -->
  <text x="360" y="394" text-anchor="middle" font-family="monospace" font-size="11" fill="#3f558f" letter-spacing="2">
    ALIEN//GLASS · CONNECTED · <tspan fill="#34f5c5">SIGNAL LIVE</tspan>
    <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite"/>
  </text>
</svg>

<h1 align="center" style="font-family:monospace;color:#34f5c5;text-shadow:0 0 18px rgba(52,245,197,.5);margin:10px 0 2px;">
  ▚ BELENTANI ▙
</h1>
<p align="center" style="color:#7cd6ff;margin-top:0;">
  <b>Pedro Marcos Santos Belentani</b> · BELENTANI / NOIACORE Λ · creador, músico, ingeniero senior y educador
</p>
</div>

---

## 🪐 Sobre la bio

Esta **bio de git** es una **terminal glass galáctica alien viva**: se bootea, escribe
la identidad y respira (cursor, scanline y estrellas animados). Hecha con
**HTML / SVG / CSS** (animaciones SMIL, vivas, sin dependencias).

## 🧬 Stack y presencia

- **Código:** HTML · CSS · JavaScript · WebGL · Node · Java
- **Plataforma matriz:** https://www.belentani.es/
- **Educación senior:** https://noiacore-education.vercel.app
- **Seguridad nivel Harvard:** https://secure-pvgr2566s-belentani7pedro-6758s-projects.vercel.app
- **Música (BELENTANI MUSIC PROD · 2938680 Records DK):** catálogo integrado en la plataforma educativa
- **Profesional:** https://www.belentani.es/professional/

## 📡 Columna de la terminal

| Comando | ¿Qué hace |
|---|---|
| `boot --identity` | arranca la identidad NOIACORE Λ |
| `whoami` | la bio, en forma de terminal |
| `cat mission.txt` | la misión: futuro real, inmersivo y seguro |

## 📄 Condiciones de uso

**No se otorga licencia a nadie.** Uso exclusivo en **Vercel**.
Contacto: **Belentani7studio@proton.me**

---

<div align="center">
  <sub>▚ NOIACORE Λ · terminal glass galáctica alien · vivo ▙</sub>
</div>


[Arquitectura y alcance del sitio](plataforma/FICHA.md)
