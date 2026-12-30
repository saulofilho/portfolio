// Pop-up windows like the ones of 1999, on the home page only.
//   1. A video opens with the page.
//   2. After 15 seconds, a casino. Close it and the joke ends there.
//      Spin the wheel and, whatever the number, the prize is two more pop-ups.
// It is all a joke: no money, no download, no tracking. The "virus" ads link to projects on this page.
addEventListener("load", () => {
  const CASINO_AFTER = 15000;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const calm = still || (navigator.connection && navigator.connection.saveData);
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));

  // ---- Windows -------------------------------------------------------------
  const stack = []; // open windows, the front one last
  let z = 60;
  const toFront = (w) => {
    w.el.style.zIndex = ++z;
    stack.push(...stack.splice(stack.indexOf(w), 1));
  };

  function openWindow({ title, label, kind, html, onClose }) {
    const el = document.createElement("section");
    el.className = `popup popup-${kind}`;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", label);
    el.innerHTML = `
      <div class="popup-bar">
        <span class="popup-title">${title}</span>
        <button class="popup-x" type="button" aria-label="Close: ${title}">
          <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9"/></svg>
        </button>
      </div>${html}`;
    const w = { el, close };
    function close() {
      if (!el.isConnected) return;
      if (onClose) onClose(el);
      el.remove();
      stack.splice(stack.indexOf(w), 1);
    }
    el.querySelector(".popup-x").addEventListener("click", close);
    el.addEventListener("pointerdown", () => toFront(w));
    drag(el);
    stack.push(w);
    document.body.append(el);
    toFront(w);
    return w;
  }

  function drag(el) {
    const bar = el.querySelector(".popup-bar");
    bar.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest("button")) return;
      const box = el.getBoundingClientRect();
      const dx = e.clientX - box.left, dy = e.clientY - box.top;
      const clamp = (v, max) => Math.max(0, Math.min(v, Math.max(0, max)));
      const move = (ev) => {
        el.style.left = clamp(ev.clientX - dx, document.documentElement.clientWidth - box.width) + "px";
        el.style.top = clamp(ev.clientY - dy, innerHeight - box.height) + "px";
        el.style.right = el.style.bottom = "auto";
      };
      const stop = () => {
        bar.removeEventListener("pointermove", move);
        bar.removeEventListener("pointerup", stop);
        bar.removeEventListener("pointercancel", stop);
      };
      bar.setPointerCapture(e.pointerId);
      bar.addEventListener("pointermove", move);
      bar.addEventListener("pointerup", stop);
      bar.addEventListener("pointercancel", stop);
    });
  }

  // Esc closes the front window. It belongs to the Colors dialog while that one is open
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && stack.length && !document.querySelector("dialog[open]")) stack[stack.length - 1].close();
  });

  // ---- 1. The video --------------------------------------------------------
  function openVideo() {
    const { el } = openWindow({
      title: "bootleg.mp4", label: "Pop-up video", kind: "video",
      html: `
        <p class="popup-ad"><span>★ You are visitor no. 1,000,000! ★</span></p>
        <video controls playsinline loop muted width="480" height="360" poster="assets/popup/bootleg.webp" preload="none"></video>
        <button class="popup-sound" type="button">CLICK HERE for sound</button>`,
      onClose(win) {
        const v = win.querySelector("video");
        v.pause();
        v.removeAttribute("src");
        v.load(); // stops the download
      },
    });
    const video = el.querySelector("video");
    const sound = el.querySelector(".popup-sound");
    video.src = "assets/popup/bootleg.mp4";
    video.muted = true; // browsers only let a video start by itself without sound
    sound.addEventListener("click", () => {
      video.muted = false;
      video.play().catch(() => {});
    });
    video.addEventListener("volumechange", () => { sound.hidden = !video.muted; });
    if (!calm) video.play().catch(() => {});
  }

  // ---- 2. The casino -------------------------------------------------------
  // The order of the numbers on a European wheel
  const WHEEL = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
  const RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
  const colour = (n) => (n === 0 ? "green" : RED.has(n) ? "red" : "black");
  const STEP = 360 / WHEEL.length;

  function wheelSVG() {
    const at = (deg, r) => {
      const a = (deg - 90) * Math.PI / 180;
      return `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`;
    };
    const fill = { green: "#0a8f3c", red: "#d01818", black: "#141414" };
    const pockets = WHEEL.map((n, i) => {
      const a = i * STEP - STEP / 2, b = a + STEP;
      return `<path d="M${at(a, 88)}A88 88 0 0 1 ${at(b, 88)}L${at(b, 52)}A52 52 0 0 0 ${at(a, 52)}Z" fill="${fill[colour(n)]}" stroke="#e8c34a" stroke-width=".8"/>` +
        `<text x="100" y="22" transform="rotate(${(i * STEP).toFixed(3)} 100 100)">${n}</text>`;
    }).join("");
    const spokes = [0, 45, 90, 135].map((d) => `<path d="M${at(d, 44)}L${at(d + 180, 44)}" stroke="#e8c34a" stroke-width="3"/>`).join("");
    return `<svg class="casino-wheel" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="#6b3410"/><circle cx="100" cy="100" r="90" fill="#e8c34a"/>
      <g class="casino-rotor">${pockets}<circle cx="100" cy="100" r="52" fill="#8a4a1a"/>${spokes}<circle cx="100" cy="100" r="13" fill="#e8c34a"/></g>
      <g class="casino-ball"><circle cx="100" cy="37" r="4.6" fill="#fff" stroke="#555" stroke-width=".8"/></g>
    </svg>`;
  }

  function openCasino() {
    const w = openWindow({
      title: "MEGA_CASINO_2000.exe", label: "Pop-up casino, a joke with no real money", kind: "casino",
      html: `
        <p class="popup-ad"><span>$$$ FREE SPIN! EVERYBODY WINS! $$$</span></p>
        <div class="casino-table">${wheelSVG()}</div>
        <p class="casino-result" role="status">The wheel is hot. Are you?</p>
        <button class="popup-go" type="button">SPIN THE WHEEL!!!</button>
        <p class="popup-small">No real money. Close me and it all ends.</p>`,
    });
    const go = w.el.querySelector(".popup-go");
    const result = w.el.querySelector(".casino-result");
    const rotor = w.el.querySelector(".casino-rotor");
    const ball = w.el.querySelector(".casino-ball");

    go.addEventListener("click", async () => {
      go.disabled = true;
      go.textContent = "NO MORE BETS...";
      result.textContent = "Round and round it goes...";
      const i = Math.floor(Math.random() * WHEEL.length);
      const n = WHEEL[i];
      // The ball stops at a random place, and the wheel stops with the number under it
      const stop = Math.random() * 360;
      const ms = still ? 0 : 5200;
      const spin = { duration: ms, easing: "cubic-bezier(.12,.6,.2,1)", fill: "forwards" };
      const turns = [
        rotor.animate([{ transform: "rotate(0deg)" }, { transform: `rotate(${1440 + stop - i * STEP}deg)` }], spin),
        ball.animate([{ transform: "rotate(0deg)" }, { transform: `rotate(${stop - 2520}deg)` }], spin),
      ];
      await Promise.all(turns.map((t) => t.finished)).catch(() => {});
      if (!w.el.isConnected) return; // closed while spinning: the joke ends here
      result.innerHTML = `<b class="casino-n casino-${colour(n)}">${n}</b> ${colour(n).toUpperCase()}! YOU WON 2 POP-UPS!`;
      go.textContent = "PRIZE DELIVERED";
      await pause(1800); // time to read the number
      if (!w.el.isConnected) return;
      openAd(0);
      await pause(500);
      openAd(1);
    });
  }

  // ---- 3. The prize --------------------------------------------------------
  const P = "https://saulofilho.github.io/";
  const ADS = [
    { title: "virus_alert.exe", skin: "alert", head: "WARNING! 1 DOG FOUND IN YOUR COMPUTER", text: "It is eating your malware. Do NOT feed it after midnight.", go: "ADOPT THE DOG", img: "hound-exe", name: "Hound.exe", url: "hound-exe/" },
    { title: "free_ram.exe", skin: "ram", head: "DOWNLOAD MORE RAM!!! 100% FREE!!!", text: "Is your PC slow? Your PC is from 1999. Doctors hate this BIOS.", go: "MAKE MY PC FASTER", img: "press-f1", name: "PRESS F1", url: "press-f1/" },
    { title: "FREE_SCREENSAVER.scr", skin: "sea", head: "FREE FISH!!! NO CREDIT CARD!!!", text: "Real* fish in YOUR monitor tonight. *The fish are not real.", go: "GIVE ME THE FISH", img: "idle-reef", name: "IDLE REEF", url: "idle-reef/" },
    { title: "mp3_4_free.htm", skin: "disco", head: "HOT MP3s!!! NEARLY CD QUALITY!!!", text: "Your song will be ready in only 47 minutes. Nobody touch the phone.", go: "DOWNLOAD NOW", img: "128-kbps", name: "128 KBPS", url: "128-kbps/" },
    { title: "SECRET_SYSTEM.htm", skin: "money", head: "HE BEAT THE CASINO WITH 1 WEIRD TRICK", text: "It took thirteen people and three casinos. You can start today.", go: "SHOW ME THE TRICK", img: "house-money", name: "HOUSE MONEY", url: "HOUSE-MONEY/" },
    { title: "lonely_flowers.htm", skin: "love", head: "1 LONELY FLOWER IN YOUR AREA!!!", text: "She has a TV station and wants to show you a film. Now.", go: "MEET THE FLOWER", img: "the-informatico", name: "the informatico", url: "the-informatico/" },
  ];
  const deck = ADS.map((ad) => [Math.random(), ad]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

  function openAd(slot) {
    const ad = deck[slot];
    openWindow({
      title: ad.title, label: `Joke ad for the project ${ad.name}`, kind: `spam popup-spam-${slot + 1} popup-skin-${ad.skin}`,
      html: `
        <p class="popup-ad"><span>${ad.head}</span></p>
        <div class="spam-body">
          <img src="assets/readme/${ad.img}.webp" width="480" alt="">
          <p>${ad.text}</p>
          <a class="popup-go" href="${P}${ad.url}" target="_blank" rel="noopener">${ad.go}</a>
        </div>
        <p class="popup-small">Not a virus. It opens ${ad.name}, a project of mine.</p>`,
    });
  }

  // ---- The clock -----------------------------------------------------------
  setTimeout(openVideo, 700);
  setTimeout(() => {
    // In a background tab the casino waits until somebody is looking
    if (!document.hidden) return openCasino();
    document.addEventListener("visibilitychange", openCasino, { once: true });
  }, CASINO_AFTER);
});
