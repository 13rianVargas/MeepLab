// MeepLab landing: language (English / Spanish), screenshots in that language, the theme picker, the night sky over
// Targon, and the download button.

const I18N = {
  en: {
    "nav.features": "Features", "nav.themes": "Themes", "nav.faq": "FAQ", "nav.download": "Download",
    "hero.eyebrow": "✦ League of Legends · macOS & Windows",
    "hero.title": 'Read the draft like the <span class="glow">stars</span> do.',
    "hero.lead": "Your draft's real odds, the picks that fit, and what decided every game.",
    "trust.free": "Free", "trust.local": "Runs on your computer", "trust.memory": "Never reads game memory", "trust.signed": "Signed auto-updates",
    "trust.count": "{n} downloads",
    "term.title": "No warnings: install from Terminal", "term.copy": "Copy", "term.copied": "Copied",
    "term.help": "Open Terminal, paste and press Return. It puts MeepLab in Applications and opens it.",
    "s1.t": "Open League", "s1.d": "MeepLab connects by itself",
    "s2.t": "Draft with the odds", "s2.d": "Picks, bans and a plan",
    "s3.t": "Learn from each game", "s3.d": "What decided it, and your LP",
    "ft1.k": "Champ select", "ft1.t": "The best picks for this exact draft", "ft1.d": "Scored overall and in lane, your own pool first.",
    "ft1.c1": "1 click shows it, 2 locks it in", "ft1.c2": "Lane swaps spotted", "ft1.c3": "Bans that hurt them", "ft1.c4": "A game plan",
    "ft2.k": "After the game", "ft2.t": "What decided it", "ft2.d": "Lanes at 14', objectives, the gold swing and the key moments.",
    "ft2.c1": "AFKs found", "ft2.c2": "Dodges saved", "ft2.c3": "Your LP, adjustable",
    "ft3.k": "Trends", "ft3.t": "Your games, told as a story", "ft3.d": "Your best pick, your best hour, and when to take a break.",
    "ft3.c1": "Tilt after losses", "ft3.c2": "Comebacks", "ft3.c3": "LP over the season", "ft3.c4": "When to play or rest",
    "ft4.k": "Clash", "ft4.t": "Scouted before, saved after", "ft4.d": "Their comfort picks to ban, and every Clash day with its bracket.",
    "ft4.c1": "Ranks of both teams", "ft4.c2": "Ban priority", "ft4.c3": "Your path and place",
    "ft5.k": "ARAM Clash", "ft5.t": "Random champions, a solid team", "ft5.d": "Checks your team's shape and points at the bench champion that fills the gap.",
    "ft6.k": "First time", "ft6.t": "A guided tour", "ft6.d": "Each part of the app lights up and says what it does.",
    "ft6.c1": "English and Spanish", "ft6.c2": "Text size up to 175%",
    "th.title": "Four skies over Targon", "th.lead": "Pick your theme, light or dark.",
    "th.lavender": "Moonflower", "th.hydrangea": "Scryer's Bloom", "th.eucalyptus": "Honeyfruit", "th.cherry": "Spirit Blossom",
    "th.dark": "Dark", "th.light": "Light", "th.alt": "MeepLab in the {t} theme, {m}",
    "new.title": "What's new in {v}", "new.all": "Every version and its notes",
    "faq.title": "Questions from the summit",
    "q1": "Is it allowed?", "a1": "It only reads what League already shows you, through Riot's local interfaces. No game memory, no enemy timers, no advice mid-game.",
    "q2": "Do I need an account?", "a2": "No. Open League and it connects. A Riot API key is optional, only to bring older games.",
    "q3": "How do updates work?", "a3": "It updates itself, every update signed and checked.",
    "q4": "macOS says it can't check the app", "a4": "Open it once, then System Settings → Privacy & Security → Open Anyway. Or install from Terminal with the command under the download button.",
    "q5": "Where do I get it on Windows?", "a5": "Download MeepLab.exe from this page: one file, no installer, and it updates itself. If SmartScreen appears: More info → Run anyway. Soon it will also be on the Microsoft Store, which installs it with no warning.",
    "final.title": "Ready when the stars align.", "final.free": "Free",
    "inst.title": "Your download has started", "inst.retry": "Didn't start?", "inst.again": "Download again",
    "inst.mac1": "Open MeepLab.dmg from your Downloads and drag MeepLab into Applications.",
    "inst.mac2": "Open MeepLab. macOS says it can't check it: click <b>Done</b> (not Move to Trash).",
    "inst.mac3": "Open <b>System Settings → Privacy &amp; Security</b>, scroll down to “MeepLab was blocked” and click <b>Open Anyway</b>.",
    "inst.mac4": "Confirm with your password or Touch ID, then <b>Open</b>. Only the first time: after that it opens like any app.",
    "inst.mac5": "Open League: MeepLab connects by itself and updates on its own.",
    "inst.macWarnTitle": "Heads up: macOS will warn you the first time",
    "inst.macWarn": "Apple only stops warning about apps whose developer pays for the Apple Developer Program (99 USD a year). MeepLab is a free project made by one person, and that subscription isn't paid yet, so macOS can't check who made it and blocks it the first time. Nothing is wrong with the app: macOS shows the same warning for any app outside that program.",
    "inst.macSorry": "Sorry for the extra steps. When MeepLab can pay for the program, this warning goes away.",
    "inst.macTerm": "Rather skip all this? The Terminal command under the download button installs it with no warning.",
    "inst.win1": "Open MeepLab.exe from your Downloads (move it anywhere first).",
    "inst.win2": "If \"Windows protected your PC\" appears: More info → Run anyway.",
    "inst.win3": "Open League: MeepLab connects by itself and updates on its own.",
    "footer.versions": "All versions", "footer.privacy": "Privacy", "footer.icons": "Medal icons by",
    "footer.legal": "MeepLab isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.",
    "dl.generic": "Download MeepLab", "dl.for": "Download for {os}", "dl.free": "Free · macOS and Windows",
    "dl.anyOs": "For macOS and Windows computers", "dl.otherNote": "MeepLab runs on a Mac or a Windows PC, next to the League client.",
    "dl.soon": "{os} version coming soon", "dl.follow": "Follow the releases", "dl.all": "All versions",
    "dl.macReq": "macOS 15+", "dl.winReq": "Windows 10 and 11",
    "dl.win": "One portable file. If SmartScreen appears: More info → Run anyway.",
    "dl.store": "Get it from Microsoft Store", "dl.storeSub": "Windows 10 and 11 · installs and updates through the Store",
    "dl.storeNote": "Free. The Store installs it and keeps it up to date.",
    "dl.storeLater": "Coming soon to the Microsoft Store too.", "dl.storeSoon": "Windows: coming soon to Microsoft Store", "dl.storeSoonSub": "The Windows version is on its way to the Microsoft Store",
    "alt.champselect": "MeepLab during a champ select", "zoom.hint": "Drag to look around",
  },
  es: {
    "nav.features": "Funciones", "nav.themes": "Temas", "nav.faq": "Preguntas", "nav.download": "Descargar",
    "hero.eyebrow": "✦ League of Legends · macOS y Windows",
    "hero.title": 'Lee el draft como lo leen las <span class="glow">estrellas</span>.',
    "hero.lead": "Las probabilidades reales de tu draft, los picks que encajan y qué decidió cada partida.",
    "trust.free": "Gratis", "trust.local": "Funciona en tu computador", "trust.memory": "Nunca lee la memoria del juego", "trust.signed": "Actualizaciones firmadas",
    "trust.count": "{n} descargas",
    "term.title": "Sin avisos: instálala desde Terminal", "term.copy": "Copiar", "term.copied": "Copiado",
    "term.help": "Abre Terminal, pega y pulsa Enter. Deja MeepLab en Aplicaciones y la abre.",
    "s1.t": "Abre League", "s1.d": "MeepLab se conecta sola",
    "s2.t": "Draftea con las probabilidades", "s2.d": "Picks, bans y un plan",
    "s3.t": "Aprende de cada partida", "s3.d": "Qué la decidió, y tus LP",
    "ft1.k": "Selección de campeones", "ft1.t": "Los mejores picks para este draft", "ft1.d": "Puntuados en general y en línea, primero tu pool.",
    "ft1.c1": "1 clic lo muestra, 2 lo fijan", "ft1.c2": "Cambios de línea detectados", "ft1.c3": "Bans que les duelen", "ft1.c4": "Un plan de partida",
    "ft2.k": "Después de la partida", "ft2.t": "Qué la decidió", "ft2.d": "Líneas al 14', objetivos, el oro y los momentos clave.",
    "ft2.c1": "AFKs detectados", "ft2.c2": "Dodges guardados", "ft2.c3": "Tus LP, ajustables",
    "ft3.k": "Tendencias", "ft3.t": "Tus partidas, contadas como historia", "ft3.d": "Tu mejor pick, tu mejor hora y cuándo tomar un descanso.",
    "ft3.c1": "Tilt tras derrotas", "ft3.c2": "Remontadas", "ft3.c3": "LP en la temporada", "ft3.c4": "Cuándo jugar o descansar",
    "ft4.k": "Clash", "ft4.t": "Explorado antes, guardado después", "ft4.d": "Sus picks de confianza para banear, y cada día de Clash con su llave.",
    "ft4.c1": "Rangos de ambos equipos", "ft4.c2": "Prioridad de bans", "ft4.c3": "Tu camino y puesto",
    "ft5.k": "ARAM Clash", "ft5.t": "Campeones al azar, un equipo sólido", "ft5.d": "Revisa la forma de tu equipo y señala el campeón del banco que llena el hueco.",
    "ft6.k": "La primera vez", "ft6.t": "Un tour guiado", "ft6.d": "Cada parte de la app se ilumina y dice para qué sirve.",
    "ft6.c1": "Inglés y español", "ft6.c2": "Texto hasta 175%",
    "th.title": "Cuatro cielos sobre Targon", "th.lead": "Elige tu tema, claro u oscuro.",
    "th.lavender": "Flor Lunar", "th.hydrangea": "Flor del Vidente", "th.eucalyptus": "Fruta de Miel", "th.cherry": "Flor Espiritual",
    "th.dark": "Oscuro", "th.light": "Claro", "th.alt": "MeepLab con el tema {t}, {m}",
    "new.title": "Novedades de la {v}", "new.all": "Todas las versiones y sus notas",
    "faq.title": "Preguntas desde la cima",
    "q1": "¿Está permitido?", "a1": "Solo lee lo que League ya te muestra, por las interfaces locales de Riot. Sin memoria del juego, sin tiempos rivales, sin consejos en partida.",
    "q2": "¿Necesito una cuenta?", "a2": "No. Abre League y se conecta. La API key de Riot es opcional, solo para traer partidas antiguas.",
    "q3": "¿Cómo se actualiza?", "a3": "Se actualiza sola, cada actualización firmada y verificada.",
    "q4": "macOS dice que no puede verificar la app", "a4": "Ábrela una vez y luego Ajustes del Sistema → Privacidad y seguridad → Abrir igualmente. O instálala desde Terminal con el comando bajo el botón de descarga.",
    "q5": "¿Dónde la consigo en Windows?", "a5": "Descarga MeepLab.exe desde esta página: un solo archivo, sin instalador, y se actualiza sola. Si aparece SmartScreen: Más información → Ejecutar de todas formas. Pronto también estará en Microsoft Store, que la instala sin ese aviso.",
    "final.title": "Lista cuando se alineen las estrellas.", "final.free": "Gratis",
    "inst.title": "Tu descarga empezó", "inst.retry": "¿No empezó?", "inst.again": "Descargar de nuevo",
    "inst.mac1": "Abre MeepLab.dmg desde Descargas y arrastra MeepLab a Aplicaciones.",
    "inst.mac2": "Abre MeepLab. macOS dirá que no puede verificarla: cierra ese aviso (no elijas <b>Trasladar a la Papelera</b>).",
    "inst.mac3": "Abre <b>Ajustes del Sistema → Privacidad y seguridad</b>, baja hasta “Se bloqueó MeepLab” y haz clic en <b>Abrir igualmente</b>.",
    "inst.mac4": "Confirma con tu contraseña o Touch ID y luego <b>Abrir</b>. Solo la primera vez: después se abre como cualquier app.",
    "inst.mac5": "Abre League: MeepLab se conecta y se actualiza sola.",
    "inst.macWarnTitle": "Ojo: macOS te avisará la primera vez",
    "inst.macWarn": "Apple solo deja de avisar con las apps cuyo desarrollador paga el Apple Developer Program (99 USD al año). MeepLab es un proyecto gratis hecho por una persona, y esa suscripción aún no está pagada, así que macOS no puede comprobar quién la hizo y la bloquea la primera vez. A la app no le pasa nada: macOS muestra el mismo aviso con cualquier app fuera de ese programa.",
    "inst.macSorry": "Perdón por los pasos de más. Cuando MeepLab pueda pagar el programa, este aviso desaparecerá.",
    "inst.macTerm": "¿Prefieres saltarte todo esto? El comando de Terminal bajo el botón de descarga la instala sin ningún aviso.",
    "inst.win1": "Abre MeepLab.exe desde Descargas (muévelo antes a donde quieras).",
    "inst.win2": "Si aparece \"Windows protegió su PC\": Más información → Ejecutar de todas formas.",
    "inst.win3": "Abre League: MeepLab se conecta y se actualiza sola.",
    "footer.versions": "Todas las versiones", "footer.privacy": "Privacidad", "footer.icons": "Íconos de las medallas de",
    "footer.legal": "MeepLab no está respaldado por Riot Games y no refleja las opiniones de Riot Games ni de nadie oficialmente involucrado en producir o administrar las propiedades de Riot Games. Riot Games y todas las propiedades asociadas son marcas comerciales o marcas registradas de Riot Games, Inc.",
    "dl.generic": "Descargar MeepLab", "dl.for": "Descargar para {os}", "dl.free": "Gratis · macOS y Windows",
    "dl.anyOs": "Para computadores con macOS y Windows", "dl.otherNote": "MeepLab funciona en un Mac o un PC con Windows, junto al cliente de League.",
    "dl.soon": "Versión para {os} muy pronto", "dl.follow": "Sigue las versiones", "dl.all": "Todas las versiones",
    "dl.macReq": "macOS 15+", "dl.winReq": "Windows 10 y 11",
    "dl.win": "Un solo archivo portable. Si aparece SmartScreen: Más información → Ejecutar de todas formas.",
    "dl.store": "Consíguela en Microsoft Store", "dl.storeSub": "Windows 10 y 11 · se instala y se actualiza desde la Store",
    "dl.storeNote": "Gratis. La Store la instala y la mantiene al día.",
    "dl.storeLater": "Pronto también en Microsoft Store.", "dl.storeSoon": "Windows: muy pronto en Microsoft Store", "dl.storeSoonSub": "La versión de Windows va en camino a Microsoft Store",
    "alt.champselect": "MeepLab durante una selección de campeones", "zoom.hint": "Arrastra para recorrerla",
  },
};

let lang = localStorage.getItem("lang") || ((navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en");
const t = (key, vars = {}) => (I18N[lang][key] ?? I18N.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
const onLang = [];

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  // Screenshots of the app in the page's language.
  document.querySelectorAll("img[data-shot]").forEach((img) => {
    const src = `/shots/${lang}/${img.dataset.shot}.jpg?v=0.4.9`;
    if (!img.src.endsWith(src)) img.src = src;
    if (I18N.en["alt." + img.dataset.shot]) img.alt = t("alt." + img.dataset.shot);
  });
  onLang.forEach((f) => f());
}
document.querySelectorAll(".lang button").forEach((b) =>
  b.addEventListener("click", () => {
    lang = b.dataset.lang;
    localStorage.setItem("lang", lang);
    applyLang();
  })
);

// Themes: the same screen in each of the app's four themes, light or dark.
(() => {
  const img = document.getElementById("theme-img");
  const themes = [...document.querySelectorAll("[data-theme]")].map((b) => b.dataset.theme);
  const modes = ["dark", "light"];
  let theme = "lavender", mode = "dark";
  const show = () => {
    img.style.opacity = ".35";
    const want = `/shots/themes/${theme}-${mode}.jpg?v=0.4.9`;
    const next = new Image();
    // Only the last choice is shown, even when an earlier picture finishes loading after it.
    next.onload = () => { if (want === `/shots/themes/${theme}-${mode}.jpg?v=0.4.9`) { img.src = want; img.style.opacity = "1"; } };
    next.src = want;
    img.alt = t("th.alt", { t: t("th." + theme), m: t("th." + mode).toLowerCase() });
    document.querySelectorAll("[data-theme]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.theme === theme)));
    document.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
  };
  document.querySelectorAll("[data-theme]").forEach((b) => b.addEventListener("click", () => { theme = b.dataset.theme; show(); }));
  document.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.mode; show(); }));
  // Load the other themes once the page is idle, so switching is instant.
  addEventListener("load", () => setTimeout(() => themes.forEach((th) => modes.forEach((m) => { new Image().src = `/shots/themes/${th}-${m}.jpg?v=0.4.9`; })), 1500));
  onLang.push(() => (img.alt = t("th.alt", { t: t("th." + theme), m: t("th." + mode).toLowerCase() })));
  show();
})();

// Tap a screenshot to see it full size (on a phone it opens at its real size, to drag around).
(() => {
  const dlg = document.getElementById("zoom");
  const big = dlg.querySelector("img");
  const close = () => dlg.close();
  document.querySelectorAll(".shot img, .window img").forEach((img) =>
    img.addEventListener("click", () => {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      // Phones: about twice the screen's width, so the app's text is readable.
      big.style.width = innerWidth < 900 ? Math.min(img.naturalWidth || 1500, innerWidth * 2.4) + "px" : "";
      if (typeof dlg.showModal === "function") dlg.showModal();
      const sc = dlg.querySelector(".zoom-scroll");
      sc.scrollLeft = 0; sc.scrollTop = 0;
    })
  );
  dlg.querySelector(".close").addEventListener("click", close);
  big.addEventListener("click", close);
})();

applyLang();

// The sky: twinkling stars, constellations that slowly breathe, comets, and starlight rising from the summit.
(() => {
  const canvas = document.getElementById("sky");
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, stars = [], groups = [], comets = [], motes = [], last = 0, nextComet = 1500;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const sprite = (inner, outer) => {
    const c = document.createElement("canvas"), g = c.getContext("2d");
    c.width = c.height = 64;
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255,246,218,1)"); grad.addColorStop(0.22, inner); grad.addColorStop(1, outer);
    g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
    return c;
  };
  const glowGold = sprite("rgba(255,217,138,.55)", "rgba(255,184,77,0)"), glowLilac = sprite("rgba(205,184,255,.5)", "rgba(180,140,255,0)");
  const mouse = { x: 0, y: 0, on: false };
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") Object.assign(mouse, { x: e.clientX, y: e.clientY, on: true }); }, { passive: true });
  document.addEventListener("pointerleave", () => (mouse.on = false));
  const summit = document.querySelector(".targon .summit");
  // Where the summit is on screen, or null when the hero has scrolled away.
  const summitAt = () => {
    if (!summit) return null;
    const b = summit.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    return y > -200 && y < H + 260 ? { x, y } : null;
  };

  // On phones the address bar shows and hides while scrolling, which changes the window's height.
  // The canvas is as tall as the largest viewport (100lvh), and the stars are only laid out again when
  // the width changes (a rotation, a resized window), so scrolling never reshuffles them.
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = innerWidth, h = Math.max(innerHeight, canvas.clientHeight || 0);
    if (w === W && h <= H) return;
    W = w; H = h;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.round((W * H) / 3600) }, () => ({
      x: rnd(0, W), y: rnd(0, H), r: Math.random() ** 2 * 1.6 + 0.25, p: rnd(0, 6.3), s: rnd(0.4, 1.8), gold: Math.random() < 0.14,
    }));
    // Constellations spread on a loose grid so they don't pile up.
    groups = [];
    const cols = Math.max(3, Math.round(W / 360)), rows = Math.max(2, Math.round(H / 320));
    for (let c = 0; c < cols; c++)
      for (let r = 0; r < rows; r++) {
        if (Math.random() < 0.35) continue;
        const cx = ((c + rnd(0.2, 0.8)) * W) / cols, cy = ((r + rnd(0.2, 0.8)) * H) / rows;
        let x = cx, y = cy;
        const pts = [[x, y]];
        for (let i = 0; i < 3 + Math.floor(rnd(0, 4)); i++) {
          const a = rnd(0, 6.3), d = rnd(40, 95);
          x += Math.cos(a) * d; y += Math.sin(a) * d * 0.7;
          pts.push([x, y]);
        }
        groups.push({ pts, p: rnd(0, 6.3), s: rnd(0.15, 0.35) });
      }
    if (reduce) requestAnimationFrame(draw);
  }

  function comet() {
    const fromLeft = Math.random() < 0.5;
    const x = fromLeft ? rnd(-100, W * 0.5) : rnd(W * 0.5, W + 100);
    const speed = rnd(0.7, 1.2);
    comets.push({ x, y: rnd(-40, H * 0.35), vx: (fromLeft ? 1 : -1) * speed, vy: speed * rnd(0.35, 0.6), life: 0, max: rnd(900, 1500), len: rnd(120, 220) });
  }

  function draw(now) {
    const dt = Math.min(64, now - (last || now));
    last = now;
    ctx.clearRect(0, 0, W, H);
    const tt = now / 1000;

    for (const g of groups) {
      const a = 0.08 + 0.12 * (0.5 + 0.5 * Math.sin(g.p + tt * g.s));
      ctx.strokeStyle = `rgba(205,184,255,${a})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      g.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
      g.pts.forEach(([x, y], i) => {
        ctx.fillStyle = `rgba(255,217,138,${0.55 + a})`;
        ctx.beginPath();
        ctx.arc(x, y, i === 0 ? 2.4 : 1.7, 0, 6.3);
        ctx.fill();
      });
    }

    for (const s of stars) {
      const a = reduce ? 0.7 : 0.25 + 0.75 * Math.abs(Math.sin(s.p + tt * s.s));
      ctx.fillStyle = s.gold ? `rgba(255,217,138,${a})` : `rgba(236,231,255,${a})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, 6.3);
      ctx.fill();
      if (s.r > 1.4 && a > 0.85) {
        ctx.strokeStyle = `rgba(255,241,201,${(a - 0.85) * 3})`;
        ctx.beginPath();
        ctx.moveTo(s.x - 6, s.y); ctx.lineTo(s.x + 6, s.y);
        ctx.moveTo(s.x, s.y - 6); ctx.lineTo(s.x, s.y + 6);
        ctx.stroke();
      }
    }

    if (!reduce) {
      nextComet -= dt;
      if (nextComet <= 0) { comet(); nextComet = rnd(2500, 6000); }
      comets = comets.filter((c) => c.life < c.max);
      for (const c of comets) {
        c.life += dt; c.x += c.vx * dt; c.y += c.vy * dt;
        const fade = Math.sin((c.life / c.max) * Math.PI);
        const n = Math.hypot(c.vx, c.vy), tx = c.x - (c.vx / n) * c.len, ty = c.y - (c.vy / n) * c.len;
        const grad = ctx.createLinearGradient(c.x, c.y, tx, ty);
        grad.addColorStop(0, `rgba(255,246,218,${0.95 * fade})`);
        grad.addColorStop(0.3, `rgba(255,217,138,${0.45 * fade})`);
        grad.addColorStop(1, "rgba(180,140,255,0)");
        ctx.strokeStyle = grad; ctx.lineWidth = 2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(tx, ty); ctx.stroke();
        ctx.fillStyle = `rgba(255,250,235,${fade})`;
        ctx.beginPath(); ctx.arc(c.x, c.y, 2.2, 0, 6.3); ctx.fill();
      }

      // Starlight rises from Targon's summit (and a little from the whole horizon) while the hero is on screen.
      // Each mote glows, sways, and leans gently toward the mouse when it passes close by.
      const top = summitAt();
      if (top && motes.length < 90 && Math.random() < 0.55) {
        const fromSummit = Math.random() < 0.7;
        motes.push({
          x: fromSummit ? top.x + rnd(-70, 70) : rnd(0, W), y: fromSummit ? top.y + rnd(-10, 30) : H + rnd(0, 30),
          vy: rnd(0.025, 0.07), vx: rnd(-0.012, 0.012), r: rnd(1.1, 3.4), life: 0, max: rnd(6000, 11000), gold: Math.random() < 0.75,
        });
      }
      motes = motes.filter((m) => m.life < m.max && m.y > -40);
      for (const m of motes) {
        m.life += dt;
        if (mouse.on) {
          const dx = mouse.x - m.x, dy = mouse.y - m.y, d = Math.hypot(dx, dy);
          if (d < 320 && d > 1) {
            const pull = (1 - d / 320) * 0.00011 * dt;
            m.vx += (dx / d) * pull; m.vy -= (dy / d) * pull * 0.5;
          }
        }
        m.vx *= 0.985; m.vy += (0.045 - m.vy) * 0.004;
        m.y -= m.vy * dt; m.x += m.vx * dt + Math.sin((m.life + m.x) / 600) * 0.15;
        const a = Math.sin((m.life / m.max) * Math.PI) * 0.9, size = m.r * 7;
        ctx.globalAlpha = a * 0.75;
        ctx.drawImage(m.gold ? glowGold : glowLilac, m.x - size / 2, m.y - size / 2, size, size);
        ctx.globalAlpha = 1;
        ctx.fillStyle = `rgba(255,246,218,${a})`;
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 0.55, 0, 6.3); ctx.fill();
      }
      requestAnimationFrame(draw);
    }
  }
  addEventListener("resize", resize);
  resize();
  requestAnimationFrame(draw);
})();

// Download button: the latest stable release's .dmg on a Mac and .exe on Windows; once the Microsoft Store listing is
// up (STORE_URL), Windows gets the Store instead (Windows trusts what the Store signs). Betas are never offered here:
// testers get them in the app.
(async () => {
  const REPO = "13rianVargas/MeepLab";
  const page = `https://github.com/${REPO}/releases`;
  const ua = navigator.userAgent;
  const os = /Mac/i.test(navigator.platform) || /Mac OS X/.test(ua) ? "mac" : /Win/i.test(navigator.platform) || /Windows/.test(ua) ? "windows" : "other";
  const $ = (id) => document.getElementById(id);
  const names = { mac: "macOS", windows: "Windows" };
  // The Store listing (https://apps.microsoft.com/detail/<Store ID>) once it's published; empty: "coming soon".
  const STORE_URL = "";

  // MeepLab.dmg / MeepLab.exe since 0.4.5; the older names, in case the latest release is ever an older one.
  const pick = (assets, kind) =>
    kind === "mac"
      ? assets.find((a) => a.name === "MeepLab.dmg") || assets.find((a) => /\.dmg$/i.test(a.name)) ||
        assets.find((a) => a.name === "MeepLab.zip") || assets.find((a) => /macOS\.zip$|^MeepLab\.zip$/i.test(a.name))
      : assets.find((a) => a.name === "MeepLab.exe") || assets.find((a) => /\.exe$/i.test(a.name));

  // Downloads by people only: since 0.4.7 the website's button gets MeepLab.dmg and its Terminal install gets
  // MeepLab-install.zip, files nothing else fetches (the apps update with MeepLab.zip / MeepLab.exe, and releases are
  // never tested by downloading these two). GitHub counts every download, so earlier releases (tests, updates) are left
  // out. Shown from MIN_SHOWN on. The Store counts Windows installs in Partner Center.
  const MIN_SHOWN = 25;
  const counted = (tag) => {
    const v = tag.replace(/^v/, "").split("-")[0].split(".").map(Number);
    return v[0] > 0 || v[1] > 4 || (v[1] === 4 && v[2] >= 7);
  };
  let latest = null, downloads = 0;
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`);
    const list = r.ok ? await r.json() : [];
    for (const rel of list)
      if (/^v\d/.test(rel.tag_name) && counted(rel.tag_name))
        for (const a of rel.assets || []) if (a.name === "MeepLab.dmg" || a.name === "MeepLab-install.zip") downloads += a.download_count;
    latest = list.find((x) => !x.draft && !x.prerelease && /^v\d/.test(x.tag_name)) || null;
  } catch (e) {}
  const mb = (bytes) => (bytes / 1048576).toFixed(1) + " MB";

  const link = (kind) => {
    if (kind === "windows" && STORE_URL) return { url: STORE_URL, store: true };
    const a = latest && pick(latest.assets || [], kind);
    return a ? { url: a.browser_download_url, version: latest.tag_name, size: a.size } : null;
  };

  function render() {
    const main = $("dl-main"), other = $("dl-other"), note = $("dl-note"), finalBtn = $("dl-final");
    if (os === "other") {
      $("dl-label").textContent = t("dl.generic");
      $("dl-sub").textContent = t("dl.anyOs");
      $("dl-final-label").textContent = t("dl.generic");
      main.href = finalBtn.href = page;
      other.style.display = "none";
      note.textContent = t("dl.otherNote");
      return;
    }
    const mine = link(os), theirsKind = os === "mac" ? "windows" : "mac", theirs = link(theirsKind);
    $("dl-term").hidden = os !== "mac";
    $("dl-term").title = t("term.help");
    $("dl-icon").textContent = os === "mac" ? "✦" : "⊞";
    if (os === "windows" && (!mine || mine.store)) {
      $("dl-label").textContent = $("dl-final-label").textContent = t(mine ? "dl.store" : "dl.storeSoon");
      $("dl-sub").textContent = t(mine ? "dl.storeSub" : "dl.storeSoonSub");
      main.href = finalBtn.href = mine ? mine.url : "#";
      note.textContent = mine ? t("dl.storeNote") : "";
    } else if (mine) {
      $("dl-label").textContent = $("dl-final-label").textContent = t("dl.for", { os: names[os] });
      $("dl-sub").textContent = `${mine.version} · ${mb(mine.size)} · ${t(os === "mac" ? "dl.macReq" : "dl.winReq")}`;
      main.href = finalBtn.href = mine.url;
      note.textContent = os === "mac" ? "" : t("dl.win") + (STORE_URL ? "" : " " + t("dl.storeLater"));
    } else {
      $("dl-label").textContent = $("dl-final-label").textContent = t("dl.soon", { os: names[os] });
      $("dl-sub").textContent = t("dl.follow");
      main.href = finalBtn.href = page;
      note.textContent = "";
    }
    if (theirsKind === "windows") {
      other.textContent = !theirs ? t("dl.storeSoon") : theirs.store ? t("dl.store") : t("dl.for", { os: names.windows });
      if (theirs) other.href = theirs.url; else other.removeAttribute("href");
    } else {
      other.textContent = theirs ? t("dl.for", { os: names[theirsKind] }) : t("dl.all");
      other.href = theirs ? theirs.url : page;
    }
    const count = $("dl-count");
    count.hidden = downloads < MIN_SHOWN;
    count.textContent = t("trust.count", { n: downloads.toLocaleString(lang) });
    renderNotes();
  }

  // What's new: the latest release's notes.
  function renderNotes() {
    if (!latest || !latest.body) return;
    const esc = (x) => x.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const inline = (x) => esc(x).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`(.+?)`/g, "<code>$1</code>");
    let html = "", inList = false;
    for (const raw of latest.body.split(/\r?\n/)) {
      const line = raw.trim();
      if (/^##?\s*download/i.test(line)) break;   // the download section is this page's job
      if (line.startsWith("- ")) { if (!inList) { html += "<ul>"; inList = true; } html += `<li>${inline(line.slice(2))}</li>`; continue; }
      if (inList) { html += "</ul>"; inList = false; }
      if (/^#{1,3}\s/.test(line)) html += `<h3>${inline(line.replace(/^#+\s*/, ""))}</h3>`;
      else if (line) html += `<p>${inline(line)}</p>`;
    }
    if (inList) html += "</ul>";
    $("new-title").textContent = t("new.title", { v: latest.tag_name });
    $("new-date").textContent = new Date(latest.published_at).toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric" });
    $("new-body").innerHTML = html;
    $("new").hidden = false;
  }

  // After a click on a download button: how to install it, like a "thanks for downloading" page.
  const dialog = $("install");
  function guide(kind, url) {
    const steps = kind === "mac" ? ["inst.mac1", "inst.mac2", "inst.mac3", "inst.mac4", "inst.mac5"] : ["inst.win1", "inst.win2", "inst.win3"];
    $("inst-steps").innerHTML = steps.map((k) => `<li>${t(k)}</li>`).join("");
    // macOS: a big red notice first. MeepLab isn't notarized (no Apple Developer Program), so say why the warning
    // comes, say sorry, and walk through Open Anyway.
    dialog.classList.toggle("mac", kind === "mac");
    $("inst-warn").hidden = kind !== "mac";
    $("inst-term").hidden = kind !== "mac";
    $("inst-link").href = url;
    if (typeof dialog.showModal === "function") setTimeout(() => dialog.showModal(), 400);
  }
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  for (const id of ["dl-main", "dl-final", "dl-other"])
    $(id).addEventListener("click", (e) => {
      const href = e.currentTarget.href;
      if (!href || href.endsWith("#")) { e.preventDefault(); return; }
      const kind = /\.dmg$|\.zip$/i.test(href) ? "mac" : /\.exe$/i.test(href) ? "windows" : null;
      if (kind) guide(kind, href);
    });
  onLang.push(render);
  render();
})();

// Copy the Terminal install command.
// Copy the Terminal install command.
document.getElementById("term-copy").addEventListener("click", async (e) => {
  const b = e.currentTarget;
  try {
    await navigator.clipboard.writeText(document.getElementById("term-cmd").textContent);
    b.textContent = t("term.copied");
    setTimeout(() => (b.textContent = t("term.copy")), 1600);
  } catch (err) {}
});

// Meeps: every meep on the page wanders on its own random path and shows its arms at random moments. The SVG is put
// inline (an <img> can't be animated from here), with its own gradient ids so a hidden copy can't take the others' color.
(async () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let src;
  try { src = await (await fetch("/meep.svg?v=0.4.9.1")).text(); } catch (e) { return; }
  const rand = (a, b) => a + Math.random() * (b - a);
  document.querySelectorAll("img.meep").forEach((img, i) => {
    const box = document.createElement("div");
    box.innerHTML = src.replace(/id="(mb|mshine)"/g, `id="$1${i}"`).replace(/url\(#(mb|mshine)\)/g, `url(#$1${i})`);
    const svg = box.querySelector("svg");
    svg.setAttribute("class", img.className);
    svg.setAttribute("aria-hidden", "true");
    img.replaceWith(svg);
    // Wander: a new spot near home every few seconds, never far (about half its size).
    const reach = Math.min(42, Math.max(10, (svg.getBoundingClientRect().width || 40) * 0.55));
    const wander = () => {
      const d = rand(2.4, 6);
      svg.style.transition = `translate ${d}s ease-in-out, rotate ${d}s ease-in-out`;
      svg.style.translate = `${rand(-reach, reach).toFixed(1)}px ${rand(-reach * 0.6, reach * 0.6).toFixed(1)}px`;
      svg.style.rotate = `${rand(-9, 9).toFixed(1)}deg`;
      setTimeout(wander, d * 1000 + rand(0, 1800));
    };
    setTimeout(wander, rand(0, 2000));
    // Arms: each one pops out at a random moment, stays a little, and hides again.
    svg.querySelectorAll(".arm").forEach((arm) => {
      arm.style.animation = "none";
      arm.style.transition = "opacity .35s ease, scale .35s ease";
      arm.style.opacity = "0";
      arm.style.scale = ".2";
      const show = () => {
        arm.style.opacity = "1"; arm.style.scale = "1";
        setTimeout(() => { arm.style.opacity = "0"; arm.style.scale = ".2"; setTimeout(show, rand(1500, 9000)); }, rand(700, 2600));
      };
      setTimeout(show, rand(500, 7000));
    });
  });
})();
