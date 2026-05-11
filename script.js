/* ═══════════════════════════════════════════════
   TERMINAL PORTFOLIO — kefito5
   script.js
   ═══════════════════════════════════════════════ */

/* ─── DATA ─── */
const DATA = {
  user: "kefito5",
  name: "Kevin JEV",
  role: "Developer from the shadows",
  location: "Costa Rica 🌎",
  school: "Universidad Castro Carazo",
  instagram: "kevinesquivelk",
  github: "github.com/kefito5",
  bio: "Where others see errors, I see vulnerabilities. Ghost in the Code.",

  skills: [
    { name: "HTML",       pct: 80 },
    { name: "CSS",        pct: 75 },
    { name: "JavaScript", pct: 65 },
    { name: "Linux",      pct: 70 },
    { name: "Git",        pct: 60 },
    { name: "Design",     pct: 72 },
  ],

  projects: [
    {
      name:  "Dashboard-de-Enlaces",
      lang:  "CSS",
      desc:  "Linktree personal con glassmorphism y neón",
      url:   "github.com/kefito5/Dashboard-de-Enlaces",
      status: "public",
    },
    {
      name:  "calc-pro-web",
      lang:  "JavaScript",
      desc:  "Calculadora funcional para el navegador",
      url:   "github.com/kefito5/calc-pro-web",
      status: "public",
    },
    {
      name:  "web_negocio",
      lang:  "HTML",
      desc:  "Página web de negocio responsive",
      url:   "github.com/kefito5/web_negocio",
      status: "public",
    },
    {
      name:  "pagina-jabones",
      lang:  "JavaScript",
      desc:  "Tienda de jabones artesanales",
      url:   "github.com/kefito5/pagina-jabones",
      status: "public",
    },
    {
      name:  "terminal-portfolio",
      lang:  "JS/CSS",
      desc:  "Este mismo portfolio — terminal interactiva",
      url:   "github.com/kefito5/terminal-portfolio",
      status: "public",
    },
  ],

  contacts: [
    { label: "GitHub",    value: "github.com/kefito5" },
    { label: "Instagram", value: "@kevinesquivelk" },
    { label: "Location",  value: "Costa Rica 🌎" },
    { label: "School",    value: "Castro Carazo" },
  ],
};

/* ─── ASCII BANNER ─── */
const ASCII_BANNER = `
 ██╗  ██╗███████╗███████╗██╗████████╗ ██████╗ ███████╗
 ██║ ██╔╝██╔════╝██╔════╝██║╚══██╔══╝██╔═══██╗██╔════╝
 █████╔╝ █████╗  █████╗  ██║   ██║   ██║   ██║███████╗
 ██╔═██╗ ██╔══╝  ██╔══╝  ██║   ██║   ██║   ██║╚════██║
 ██║  ██╗███████╗██║      ██║   ██║   ╚██████╔╝███████║
 ╚═╝  ╚═╝╚══════╝╚═╝      ╚═╝   ╚═╝    ╚═════╝ ╚══════╝`;

/* ─── BOOT MESSAGES ─── */
const BOOT_MSGS = [
  { text: "BIOS v2.6.0  —  Ghost Systems Inc.",          cls: "muted",  delay: 0   },
  { text: "Iniciando kernel...",                          cls: "",       delay: 120 },
  { text: "Cargando módulos de red............. [OK]",   cls: "ok",     delay: 280 },
  { text: "Montando sistema de archivos......... [OK]",   cls: "ok",     delay: 420 },
  { text: "Iniciando servicio SSH............... [OK]",   cls: "ok",     delay: 560 },
  { text: "Cargando perfil de kefito5........... [OK]",   cls: "ok",     delay: 720 },
  { text: "⚠  Modo fantasma activado",                   cls: "warn",   delay: 880 },
  { text: "Sistema listo. Bienvenido.",                   cls: "ok",     delay: 1050 },
  { text: "",                                             cls: "",       delay: 1150 },
];

/* ─── COMMANDS ─── */
const COMMANDS = {

  help() {
    return `<span class="label">Comandos disponibles:</span>

  <span class="accent">whoami</span>         — Muestra información del usuario
  <span class="accent">about</span>          — Alias de cat about.txt
  <span class="accent">cat about.txt</span>  — Sobre mí
  <span class="accent">ls</span>             — Lista el directorio actual
  <span class="accent">ls projects</span>    — Lista de proyectos
  <span class="accent">cat skills.txt</span> — Mis habilidades
  <span class="accent">cat contact.txt</span>— Información de contacto
  <span class="accent">github</span>         — Abre mi GitHub
  <span class="accent">instagram</span>      — Abre mi Instagram
  <span class="accent">banner</span>         — Muestra el banner ASCII
  <span class="accent">date</span>           — Fecha y hora actual
  <span class="accent">uname</span>          — Info del sistema
  <span class="accent">history</span>        — Historial de comandos
  <span class="accent">clear</span>          — Limpia la terminal
  <span class="accent">exit</span>           — Cierra la sesión

<span class="muted">Tip: usa ↑ ↓ para navegar el historial, Tab para autocompletar</span>`;
  },

  whoami() {
    return `<span class="label">Usuario:</span>   <span class="value">${DATA.name}</span>  (<span class="accent">${DATA.user}</span>)
<span class="label">Rol:</span>      <span class="value">${DATA.role}</span>
<span class="label">Lugar:</span>    <span class="value">${DATA.location}</span>
<span class="label">Escuela:</span>  <span class="value">${DATA.school}</span>
<span class="label">GitHub:</span>   <span class="link" onclick="open('https://${DATA.github}')">${DATA.github}</span>
<span class="label">IG:</span>       <span class="link" onclick="open('https://instagram.com/${DATA.instagram}')">@${DATA.instagram}</span>`;
  },

  "cat about.txt"() {
    return `<span class="ascii-art">${ASCII_BANNER}</span>
<span class="separator">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>
  <span class="value">"${DATA.bio}"</span>
<span class="separator">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

  Soy <span class="label">Kevin</span>, estudiante de desarrollo en Costa Rica.
  Me apasiona el diseño, la seguridad y el código que
  hace que la gente diga: <span class="accent">"¿cómo hiciste eso?"</span>

  Trabajo con HTML, CSS y JavaScript. Cada proyecto
  que subo a GitHub es un experimento nuevo.

  <span class="muted">[ kefito5@ghost ~ ]$ _</span>`;
  },

  about() { return COMMANDS["cat about.txt"](); },

  ls() {
    return `<span class="muted">drwxr-xr-x</span>  <span class="value">projects/</span>
<span class="muted">-rw-r--r--</span>  <span class="value">about.txt</span>
<span class="muted">-rw-r--r--</span>  <span class="value">skills.txt</span>
<span class="muted">-rw-r--r--</span>  <span class="value">contact.txt</span>
<span class="muted">-rwxr-xr-x</span>  <span class="accent">ghost.sh</span>

<span class="muted">Tip: escribe <kbd>ls projects</kbd> para ver los proyectos</span>`;
  },

  "ls projects"() {
    let rows = DATA.projects.map((p, i) => {
      const num = String(i + 1).padStart(2, "0");
      return `  <span class="muted">[${num}]</span> <span class="link" onclick="window.open('https://${p.url}')">${p.name.padEnd(28)}</span><span class="proj-lang">${p.lang.padEnd(12)}</span><span class="muted">${p.desc}</span>`;
    });
    return `<span class="label">📁 ~/projects</span>
<span class="separator">──────────────────────────────────────────────────────────</span>
${rows.join("\n")}
<span class="separator">──────────────────────────────────────────────────────────</span>
<span class="muted">${DATA.projects.length} repositorios públicos</span>`;
  },

  "cat skills.txt"() {
    const bars = DATA.skills.map(s =>
      `<div class="skill-bar-wrap">
        <span class="skill-name">${s.name}</span>
        <div class="skill-bar"><div class="skill-fill" data-pct="${s.pct}" style="width:0"></div></div>
        <span class="skill-pct">${s.pct}%</span>
      </div>`
    ).join("");

    return `<span class="label">⚙  Habilidades técnicas</span>
<span class="separator">─────────────────────────────────</span>

${bars}

<span class="muted">Siempre aprendiendo más...</span>`;
  },

  "cat contact.txt"() {
    const lines = DATA.contacts.map(c =>
      `  <span class="label">${c.label.padEnd(12)}</span><span class="value">${c.value}</span>`
    ).join("\n");

    return `<span class="label">📬 Contacto</span>
<span class="separator">─────────────────────────────────</span>
${lines}

  <span class="muted">¿Collabs? Encuéntrame en Instagram.</span>`;
  },

  github() {
    window.open(`https://${DATA.github}`, "_blank");
    return `<span class="ok">✓ Abriendo ${DATA.github} en el navegador...</span>`;
  },

  instagram() {
    window.open(`https://instagram.com/${DATA.instagram}`, "_blank");
    return `<span class="ok">✓ Abriendo @${DATA.instagram} en el navegador...</span>`;
  },

  banner() {
    return `<span class="ascii-art">${ASCII_BANNER}</span>
<span class="muted">          Ghost in the Code  —  kefito5</span>`;
  },

  date() {
    const now = new Date();
    return `<span class="value">${now.toLocaleString("es-CR", {
      weekday: "long", year: "numeric", month: "long",
      day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit"
    })}</span>`;
  },

  uname() {
    return `<span class="value">GhostOS 2.6.0-kefito5-amd64  ${new Date().toDateString()}  GNU/Linux</span>`;
  },

  history() {
    if (!cmdHistory.length) return `<span class="muted">(sin historial)</span>`;
    return cmdHistory
      .map((c, i) => `  <span class="muted">${String(i + 1).padStart(3)}  </span><span class="value">${escapeHtml(c)}</span>`)
      .join("\n");
  },

  clear() {
    document.getElementById("output").innerHTML = "";
    return null; // sin output
  },

  exit() {
    document.getElementById("input-line").style.display = "none";
    return `<span class="warn">Cerrando sesión...</span>
<span class="muted">Goodbye, ${DATA.user}. Stay in the shadows. 👻</span>`;
  },
};

/* ─── UTILIDADES ─── */
function escapeHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

function scrollToBottom() {
  const t = document.getElementById("terminal");
  t.scrollTop = t.scrollHeight;
}

/* ─── HISTORIAL DE COMANDOS ─── */
let cmdHistory = [];
let historyIdx  = -1;

/* ─── BOOT SEQUENCE ─── */
function runBoot() {
  const container = document.getElementById("boot-sequence");
  BOOT_MSGS.forEach(({ text, cls, delay }) => {
    setTimeout(() => {
      const line = document.createElement("div");
      line.className = `boot-line ${cls}`;
      line.textContent = text || " ";
      container.appendChild(line);
      scrollToBottom();
    }, delay);
  });

  // Autorun "whoami" al arrancar
  const totalDelay = BOOT_MSGS[BOOT_MSGS.length - 1].delay + 400;
  setTimeout(() => {
    typeCommand("whoami", true);
  }, totalDelay);
}

/* ─── RENDER DE OUTPUT ─── */
function printEntry(cmd, html) {
  const output = document.getElementById("output");

  // Prompt del comando
  const entry = document.createElement("div");
  entry.className = "history-entry";

  const promptLine = document.createElement("div");
  promptLine.className = "history-prompt";
  promptLine.innerHTML = `
    <span class="prompt">
      <span class="prompt-user">${DATA.user}</span><span class="prompt-at">@</span><span class="prompt-host">ghost</span><span class="prompt-sep">:</span><span class="prompt-dir">~</span><span class="prompt-dollar">$</span>
    </span>
    <span class="history-cmd">${escapeHtml(cmd)}</span>`;
  entry.appendChild(promptLine);

  // Respuesta
  if (html !== null && html !== undefined) {
    const resp = document.createElement("div");
    resp.className = "response-block";
    resp.innerHTML = html;
    entry.appendChild(resp);

    // Animar skill bars si las hay
    requestAnimationFrame(() => {
      resp.querySelectorAll(".skill-fill[data-pct]").forEach(el => {
        setTimeout(() => {
          el.style.width = el.dataset.pct + "%";
        }, 50);
      });
    });
  }

  output.appendChild(entry);
  scrollToBottom();
}

/* ─── PROCESAR COMANDO ─── */
function processCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;

  // Guardar en historial
  if (cmdHistory[cmdHistory.length - 1] !== cmd) {
    cmdHistory.push(cmd);
  }
  historyIdx = cmdHistory.length;

  const handler = COMMANDS[cmd];
  if (handler) {
    const result = handler();
    printEntry(raw.trim(), result);
  } else {
    printEntry(raw.trim(), `<span class="error">bash: comando no encontrado: <b>${escapeHtml(cmd)}</b></span>
<span class="muted">Escribe <b>help</b> para ver los comandos disponibles.</span>`);
  }
}

/* ─── AUTOCOMPLETADO ─── */
const ALL_COMMANDS = Object.keys(COMMANDS);

function autocomplete(partial) {
  if (!partial) return;
  const matches = ALL_COMMANDS.filter(c => c.startsWith(partial.toLowerCase()));
  if (matches.length === 1) {
    return matches[0];
  }
  return null;
}

/* ─── TYPING ANIMATION (para boot) ─── */
function typeCommand(cmd, autoRun = false) {
  const input = document.getElementById("cmd-input");
  let i = 0;
  const interval = setInterval(() => {
    if (i < cmd.length) {
      input.value += cmd[i];
      updateCursorPos();
      i++;
    } else {
      clearInterval(interval);
      if (autoRun) {
        setTimeout(() => {
          processCommand(input.value);
          input.value = "";
          updateCursorPos();
        }, 300);
      }
    }
  }, 60);
}

/* ─── POSICIÓN DEL CURSOR ─── */
function updateCursorPos() {
  const input  = document.getElementById("cmd-input");
  const cursor = document.getElementById("cursor-block");
  const canvas = document.createElement("canvas");
  const ctx    = canvas.getContext("2d");
  ctx.font     = getComputedStyle(input).font;
  const w      = ctx.measureText(input.value).width;
  cursor.style.left = w + "px";
}

/* ─── EVENTOS DE TECLADO ─── */
function initInput() {
  const input = document.getElementById("cmd-input");

  // Click en la terminal → focus input
  document.getElementById("terminal").addEventListener("click", () => input.focus());
  document.querySelector(".screen").addEventListener("click", () => input.focus());

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      processCommand(input.value);
      input.value = "";
      updateCursorPos();
    }

    else if (e.key === "Tab") {
      e.preventDefault();
      const completed = autocomplete(input.value);
      if (completed) {
        input.value = completed;
        updateCursorPos();
      }
    }

    else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        input.value = cmdHistory[historyIdx] || "";
        updateCursorPos();
      }
    }

    else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx < cmdHistory.length - 1) {
        historyIdx++;
        input.value = cmdHistory[historyIdx] || "";
      } else {
        historyIdx = cmdHistory.length;
        input.value = "";
      }
      updateCursorPos();
    }

    else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      COMMANDS.clear();
    }

    else if (e.key === "c" && e.ctrlKey) {
      e.preventDefault();
      printEntry(input.value + "^C", null);
      input.value = "";
      updateCursorPos();
    }
  });

  input.addEventListener("input", updateCursorPos);

  // Focus inicial
  setTimeout(() => input.focus(), 100);
}

/* ─── TAB TITLE easter egg ─── */
document.addEventListener("visibilitychange", () => {
  document.title = document.hidden
    ? "👻 ghost@kefito5:~"
    : "kefito5 — terminal";
});

/* ─── INIT ─── */
document.addEventListener("DOMContentLoaded", () => {
  runBoot();
  initInput();
});