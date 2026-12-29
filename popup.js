// A pop-up window like the ones of 1999: it opens by itself when the home page loads.
// The X (or Esc) really closes it, and the title bar drags it around.
addEventListener("load", () => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches ||
    (navigator.connection && navigator.connection.saveData);

  const win = document.createElement("section");
  win.className = "popup";
  win.setAttribute("role", "dialog");
  win.setAttribute("aria-label", "Pop-up video");
  win.innerHTML = `
    <div class="popup-bar">
      <span class="popup-title">bootleg.mp4</span>
      <button class="popup-x" type="button" aria-label="Close the pop-up">
        <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9"/></svg>
      </button>
    </div>
    <p class="popup-ad"><span>★ You are visitor no. 1,000,000! ★</span></p>
    <video controls playsinline loop width="480" height="360" poster="assets/popup/bootleg.webp" preload="none"></video>
    <button class="popup-sound" type="button">CLICK HERE for sound</button>`;

  const video = win.querySelector("video");
  const sound = win.querySelector(".popup-sound");
  const bar = win.querySelector(".popup-bar");
  video.src = "assets/popup/bootleg.mp4";
  video.muted = true; // browsers only let a video start by itself without sound

  function close() {
    video.pause();
    video.removeAttribute("src");
    video.load(); // stops the download
    win.remove();
    removeEventListener("keydown", onKey);
  }
  function onKey(e) {
    // Esc belongs to the Colors dialog while that one is open
    if (e.key === "Escape" && !document.querySelector("dialog[open]")) close();
  }
  win.querySelector(".popup-x").addEventListener("click", close);
  addEventListener("keydown", onKey);

  sound.addEventListener("click", () => {
    video.muted = false;
    video.play().catch(() => {});
  });
  video.addEventListener("volumechange", () => { sound.hidden = !video.muted; });

  bar.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
    const box = win.getBoundingClientRect();
    const dx = e.clientX - box.left, dy = e.clientY - box.top;
    const clamp = (v, max) => Math.max(0, Math.min(v, Math.max(0, max)));
    const move = (ev) => {
      win.style.left = clamp(ev.clientX - dx, document.documentElement.clientWidth - box.width) + "px";
      win.style.top = clamp(ev.clientY - dy, innerHeight - box.height) + "px";
      win.style.right = win.style.bottom = "auto";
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

  setTimeout(() => {
    document.body.append(win);
    if (!calm) video.play().catch(() => {});
  }, 700);
});
