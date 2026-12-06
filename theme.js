// Saved colors and style, applied before the page paints.
// Styles are adapted from the theme picker in ACID ENGINEER: a color pair plus a set of fonts.
(function () {
  var G = "https://fonts.googleapis.com/css2?";
  var FONTS = {
    archivo: { g: "family=Archivo:wght@400;500;700;900&family=Space+Mono:wght@400;700", display: "Archivo,system-ui,sans-serif", body: "Archivo,system-ui,sans-serif", mono: '"Space Mono",monospace' },
    c64: { g: "family=Press+Start+2P&family=VT323", display: '"Press Start 2P",monospace', body: "VT323,monospace", mono: "VT323,monospace" },
    win95: { g: "", display: 'Tahoma,Verdana,"Segoe UI",Arial,sans-serif', body: "Tahoma,Verdana,Arial,sans-serif", mono: '"Courier New",Courier,monospace' },
    matrix: { g: "family=Share+Tech+Mono", display: '"Share Tech Mono",monospace', body: '"Share Tech Mono",monospace', mono: '"Share Tech Mono",monospace' },
    dos: { g: "family=VT323", display: "VT323,monospace", body: "VT323,monospace", mono: "VT323,monospace" },
    cyber: { g: "family=Chakra+Petch:wght@400;500;700&family=Share+Tech+Mono", display: '"Chakra Petch",sans-serif', body: '"Chakra Petch",sans-serif', mono: '"Share Tech Mono",monospace' },
    plex: { g: "family=Archivo:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500;700", display: "Archivo,system-ui,sans-serif", body: "Archivo,system-ui,sans-serif", mono: '"IBM Plex Mono",monospace' },
    courier: { g: "family=Courier+Prime:ital,wght@0,400;0,700;1,400", display: '"Courier Prime",monospace', body: '"Courier Prime",monospace', mono: '"Courier Prime",monospace' },
    ega: { g: "family=Silkscreen:wght@400;700&family=VT323", display: "Silkscreen,monospace", body: "VT323,monospace", mono: "VT323,monospace" },
    caipora: { g: "family=Newsreader:opsz,wght@6..72,400..700&family=IBM+Plex+Mono:wght@400;500;700", display: "Newsreader,Georgia,serif", body: "Newsreader,Georgia,serif", mono: '"IBM Plex Mono",monospace' },
  };
  // [id, name, from, bg, fg, font]
  var LIST = [
    ["neon", "Neon", "", "#1C1236", "#FBFF12", "archivo"],
    ["c64", "C64", "", "#40318D", "#B4A9F5", "c64"],
    ["win95", "Win 95", "", "#C0C0C0", "#000000", "win95"],
    ["matrix", "Matrix", "", "#000000", "#00FF41", "matrix"],
    ["dos", "DOS", "", "#0000AA", "#DDDDDD", "dos"],
    ["cyber", "Cyberpunk", "", "#0A0612", "#FCEE0A", "cyber"],
    ["phosphor", "Phosphor", "GL!TCH", "#081226", "#A0EEA0", "plex"],
    ["noir", "Noir", "COLD CASE", "#0B0B0C", "#ECE6D6", "courier"],
    ["ega", "EGA", "EGA dither", "#150A2E", "#FFFF55", "ega"],
    ["proof", "Proof", "Spectral Relief", "#F4F3EF", "#17171A", "plex"],
    ["caipora", "Caipora", "Caipora", "#F3EEE3", "#1F2A44", "caipora"],
  ];
  var STYLES = LIST.map(function (s) {
    return { id: s[0], name: s[1], from: s[2], bg: s[3], fg: s[4], font: FONTS[s[5]] };
  });
  var r = document.documentElement;
  var loaded = {};

  function loadFonts(list) {
    var q = list.map(function (f) { return f.g; }).filter(function (g) { return g && !loaded[g]; });
    if (!q.length) return;
    q.forEach(function (g) { loaded[g] = 1; });
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = G + q.join("&") + "&display=swap";
    document.head.appendChild(l);
  }
  function find(id) {
    for (var i = 0; i < STYLES.length; i++) if (STYLES[i].id === id) return STYLES[i];
    return null;
  }
  // Sets the fonts of a style, or puts the default fonts back when there is none
  function setStyle(id) {
    var s = find(id);
    var props = ["--f-sans", "--f-display", "--f-mono"];
    if (!s) {
      props.forEach(function (p) { r.style.removeProperty(p); });
      delete r.dataset.style;
      return;
    }
    loadFonts([s.font]);
    r.style.setProperty("--f-sans", s.font.body);
    r.style.setProperty("--f-display", s.font.display);
    r.style.setProperty("--f-mono", s.font.mono);
    r.dataset.style = s.id;
  }

  window.PortfolioStyles = { list: STYLES, find: find, setStyle: setStyle, loadAll: function () { loadFonts(STYLES.map(function (s) { return s.font; })); } };

  try {
    var c = JSON.parse(localStorage.getItem("colors") || "null"), hex = /^#[0-9A-F]{6}$/i;
    if (c && hex.test(c.bg) && hex.test(c.fg)) {
      r.style.setProperty("--bg", c.bg);
      r.style.setProperty("--fg", c.fg);
      if (c.low) r.dataset.contrast = "low";
      if (c.style) setStyle(c.style);
    }
  } catch (e) {}
})();
