function prepareLetter(ending, semester, stats) {
  const form = document.getElementById("letter");
  const { message, category } = form.elements;
  const send = form.querySelector("button");
  const status = form.querySelector('[role="status"]');
  const counter = document.getElementById("letter-count");
  const snapshot = { ending, semester, stats: { ...stats }, version: "local-build" };
  form.reset();
  const current = Symbol();
  form.round = current;
  let busy = false;
  let id;
  function lock(value) {
    busy = message.disabled = category.disabled = value;
    update();
  }
  function update() {
    const length = Array.from(message.value).length;
    counter.textContent = length + " / 500" + (length > 500 ? "，請縮短留言" : "");
    send.disabled = busy || !message.value.trim() || length > 500;
  }
  status.textContent = "";
  lock(false);
  form.oninput = () => {
    id = undefined;
    status.textContent = "";
    update();
  };
  form.onsubmit = async event => {
    event.preventDefault();
    update();
    if (send.disabled) return;
    lock(true);
    status.textContent = "寄送中…";
    try {
      id ??= crypto.randomUUID();
      const response = await fetch("/api/feedback", {
        method: "POST", headers: {"Content-Type":"application/json"},
        body: JSON.stringify({...snapshot, id, message:message.value.trim(), category:category.value}),
        signal: AbortSignal.timeout(12000)
      });
      if (!response.ok || (await response.json()).saved !== true) throw Error(String(response.status));
      if (form.round !== current) return;
      status.textContent = "謝謝你為我們的中正宇宙留下了一點故事。";
    } catch (error) {
      if (form.round !== current) return;
      lock(false);
      status.textContent = error.message === "429" ? "寄送太頻繁，請稍後再試。" :
        error.message === "409" ? "剛剛已寄過相同留言。" : "無法確認送達，已保留留言，請稍後再試。";
    }
  };
}

(() => {
  const panel = document.getElementById("letter-window");
  const opener = document.getElementById("letter-open");
  const bar = document.getElementById("letter-bar");
  const form = document.getElementById("letter");
  const viewport = window.visualViewport;
  let drag, motion, position;

  function fit() {
    if (panel.hidden) return;
    const x = viewport?.offsetLeft ?? 0, y = viewport?.offsetTop ?? 0;
    const width = viewport?.width ?? innerWidth, height = viewport?.height ?? innerHeight;
    panel.style.maxHeight = Math.max(0, height - 16) + "px";
    panel.style.maxWidth = Math.max(0, width - 16) + "px";
    const right = x + width - panel.offsetWidth, bottom = y + height - panel.offsetHeight;
    panel.style.left = Math.max(x + 8, Math.min(position?.x ?? right - 16, right - 8)) + "px";
    panel.style.top = Math.max(y + 8, Math.min(position?.y ?? bottom - 16, bottom - 8)) + "px";
  }

  function toggle(open, reset = false) {
    drag = null;
    motion?.cancel();
    opener.setAttribute("aria-expanded", String(open));
    opener.hidden = open;
    panel.inert = !open;
    if (open) {
      panel.hidden = false;
      fit();
      bar.firstElementChild.focus({preventScroll:true});
    } else if (!reset) opener.focus({preventScroll:true});
    if (reset || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      panel.hidden = !open;
      return;
    }
    motion = panel.animate([{opacity:0, transform:"translateY(6px)"}, {opacity:1, transform:"none"}],
      {duration:140, easing:"ease-out", direction:open ? "normal" : "reverse"});
    if (!open) motion.onfinish = () => { if (panel.inert) panel.hidden = true; };
  }

  opener.onclick = () => toggle(true);
  for (const button of bar.querySelectorAll("button")) button.onclick = () => toggle(false);
  bar.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest("button")) return;
    const rect = panel.getBoundingClientRect();
    drag = {id:event.pointerId, dx:event.clientX - rect.left, dy:event.clientY - rect.top};
    bar.setPointerCapture(event.pointerId);
  };
  bar.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    position = {x:event.clientX - drag.dx, y:event.clientY - drag.dy};
    fit();
  };
  bar.onlostpointercapture = () => { drag = null; };
  panel.onkeydown = event => {
    if (event.key === "Escape") {
      event.preventDefault();
      toggle(false);
    } else if (event.target.id === "letter-title") {
      const delta = {ArrowLeft:[-16,0], ArrowRight:[16,0], ArrowUp:[0,-16], ArrowDown:[0,16]}[event.key];
      if (!delta) return;
      event.preventDefault();
      position = {x:panel.offsetLeft + delta[0], y:panel.offsetTop + delta[1]};
      fit();
    }
  };
  window.addEventListener("resize", fit);
  viewport?.addEventListener("resize", fit);
  viewport?.addEventListener("scroll", fit);
  new ResizeObserver(fit).observe(panel);
  document.getElementById("graduation").addEventListener("close", () => {
    position = null;
    toggle(false, true);
    form.round = null;
    form.reset();
    form.scrollTop = 0;
    form.oninput?.();
  });
})();
