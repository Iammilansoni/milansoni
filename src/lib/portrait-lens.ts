const turn = Math.PI * 2;
function lerp(a: number, b: number, k: number) {
  return a + (b - a) * k;
}
function smooth(value: number) {
  const x = Math.max(0, Math.min(1, value));
  return x * x * (3 - 2 * x);
}

// The portrait, type and career highlights share the same reversible timeline.
// Keep the content readable in normal flow until a canvas is available.
export function mountLens(root: HTMLElement) {
  const find = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const panel = find(".lens-frame");
  const surface = root.querySelector("canvas")!;
  const context = surface.getContext("2d");
  if (!context || !context.createConicGradient) return;
  const ctx = context;
  const motionOff = matchMedia("(prefers-reduced-motion: reduce), (max-height:649px)");
  const person = find(".person"),
    name = find(".identity"),
    credits = find(".credits"),
    caption = find(".caption");
  const first = find(".identity span"),
    last = find(".identity em");
  const type = find(".type-break"),
    lines = type.querySelectorAll("div");
  const highlights = find(".highlights");
  let W = 0,
    H = 0,
    R = 0,
    mobile = false,
    runway = 0,
    frame = 0,
    px = 0,
    py = 0,
    x = 0,
    y = 0;
  let visible = true;
  let centers = [0, 0];
  let lastScroll = 0,
    skew = 0;
  const grain = document.createElement("canvas");
  grain.width = grain.height = 144;
  const brush = grain.getContext("2d")!;
  const texture = brush.createImageData(144, 144);
  for (let i = 0; i < texture.data.length; i += 4) {
    const value = Math.floor(Math.random() * 256);
    texture.data.set([value, value, value, 255], i);
  }
  brush.putImageData(texture, 0, 0);
  panel.style.setProperty("--grain", "url(" + grain.toDataURL() + ")");

  function resize() {
    root.toggleAttribute("data-motion", !motionOff.matches);
    W = surface.clientWidth;
    H = surface.clientHeight;
    if (!W || !H) return;
    mobile = W <= 760;
    R = Math.min(H * (mobile ? 0.26 : 0.34), W * (mobile ? 0.49 : 0.247));
    runway = motionOff.matches ? 0 : root.offsetHeight - H;
    const ratio = Math.min(2, devicePixelRatio, 2600 / W);
    surface.width = W * ratio;
    surface.height = H * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    centers = Array.from(lines, (line) => 50 - (line.querySelector("span")!.offsetWidth * 50) / W);
    if (motionOff.matches) x = y = px = py = skew = 0;
    schedule();
  }
  function schedule() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }
  function draw() {
    frame = 0;
    const offset = -root.getBoundingClientRect().top;
    const p = runway ? Math.max(0, Math.min(1, offset / runway)) : 0;
    const fade = smooth(p / 0.27),
      split = smooth((p - 0.08) / 0.45),
      focus = smooth((p - 0.46) / 0.29);
    const t = smooth((p - 0.18) / 0.2) * (1 - smooth((p - 0.48) / 0.17));
    x = lerp(x, px, 0.14);
    y = lerp(y, py, 0.14);
    skew =
      mobile || !runway ? 0 : lerp(skew, Math.max(-3, Math.min(3, (offset - lastScroll) / 8)), 0.2);
    lastScroll = offset;
    if (Math.abs(x - px) + Math.abs(y - py) > 0.002 || Math.abs(skew) > 0.02) schedule();
    person.style.opacity = String(1 - smooth(p / 0.42));
    person.style.transform = "translate(-50%,-50%) scale(" + (1 + split * 0.18) + ")";
    for (const el of [name, credits, caption]) el.style.opacity = String(1 - fade);
    credits.inert = fade > 0.98;
    first.style.transform = "translateX(" + -fade * 37 + "%)";
    last.style.transform = "translateX(" + fade * 37 + "%)";
    type.style.opacity = String(t);
    const distance = (smooth((p - 0.1) / 0.65) - 0.5) * (mobile ? 34 : 80);
    lines.forEach((line, i) => {
      line.style.transform =
        "translateX(" + (centers[i] + (i ? -distance : distance)) + "vw) skewX(" + skew + "deg)";
    });
    const reveal = runway ? smooth((p - 0.56) / 0.32) : 1;
    highlights.style.opacity = String(reveal);
    highlights.inert = reveal < 0.1;
    highlights.style.transform = "translateY(" + (1 - reveal) * 70 + "px)";
    paint(split, focus, t);
  }
  function paint(split: number, focus: number, t: number) {
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H * lerp(mobile ? 0.365 : 0.466, 0.54, focus));
    ctx.rotate(-0.32 + 0.08 * x + split * 0.85);
    const stretch = lerp(0.84 + 0.065 * x, 0.24, split);
    const depth = lerp(0.048, mobile ? 0.12 : 0.19, split) * R;
    const a = 1 - 0.63 * t;
    function ring(
      rx: number,
      ry: number,
      start: number,
      end: number,
      color: string | CanvasGradient,
      width: number,
    ) {
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, start, end);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }
    const bright = ctx.createConicGradient(0.8 + x * 0.6 + y * 0.18, 0, 0);
    for (const [i, c] of [
      "#272b2e",
      "#525d64",
      "#14161c",
      "#bac6cd",
      "#292c31",
      "#101317",
      "#52565a",
      "#c3ccd4",
      "#25272a",
      "#343e43",
      "#111317",
      "#787b81",
      "#e9e9e9",
      "#1f262b",
      "#616265",
      "#101317",
      "#272b2e",
    ].entries())
      bright.addColorStop(i / 16, c);
    ctx.globalAlpha = (1 - focus) * a;
    for (let i = -3; i <= 3; i++) {
      ctx.save();
      ctx.translate(i * depth * (1 + y * 0.08), 0);
      const r = R * (1 - Math.abs(i) * 0.022);
      const rx = r * stretch;
      const light = ctx.createLinearGradient(-rx, 0, rx, 0);
      light.addColorStop(0, "#cddbe632");
      light.addColorStop(0.25, "#42506805");
      light.addColorStop(0.8, "#18232d09");
      light.addColorStop(1, "#bedefa1a");
      ring(rx, r, 0, turn, light, r * 0.062);
      ring(rx * 0.97, r * 0.97, 0, turn, bright, r * 0.003);
      ring(rx, r, 0, turn, bright, r * 0.01);
      ring(rx + 1, r + 1, 0.98, 4.22, "#d8eff16b", 0.7);
      if (i === -2 || i === 2) ring(rx - 3, r - 3, 2.38, 3.65, "#a4f5faac", 0.8);
      ctx.restore();
    }
    ring(R * 1.109, R * 1.16, 0, turn, "#c9e2f044", 0.6);
    for (let i = 0; i < 240; i++) {
      const angle = (turn * i) / 240 + x * 0.1 + split * 0.7;
      const c = Math.cos(angle) * 1.109,
        s = Math.sin(angle) * 1.16;
      ctx.beginPath();
      ctx.moveTo(c * R, s * R);
      const length = R * (i % 20 == 0 ? 0.036 : i % 5 == 0 ? 0.018 : 0.007);
      ctx.lineTo(c * (R + length), s * (R + length));
      ctx.strokeStyle = i % 20 ? "#bac6d27a" : "#95e9ed";
      ctx.lineWidth = i % 20 ? 0.7 : 1.4;
      ctx.stroke();
    }
    ctx.restore();
    ctx.save();
    ctx.translate(W / 2, H * lerp(mobile ? 0.365 : 0.466, 0.54, focus));
    for (let i = 0; i < 20; i++) {
      const angle = (i * turn) / 20 + split * 2.5;
      for (let j = 0; j < 70; j++) {
        const u = Math.sin(i * 334.45 + j * 3.781),
          v = Math.cos(j * 5.87 + i * 927);
        const point = (i + j) % 17 === 0;
        ctx.globalAlpha = (1 - focus) * (0.35 + u * 0.27) * a;
        ctx.fillStyle = point ? "#90effa" : "#d7e1ea";
        const r = R * (0.97 + v * 0.1 + u * 0.1);
        const theta = angle + u * 0.3 + x * 0.05;
        ctx.fillRect(r * Math.cos(theta), r * Math.sin(theta), point ? 2 : 1, point ? 2 : 1);
      }
    }
    ctx.restore();
  }

  function pointer(e: PointerEvent) {
    if (!visible || e.pointerType !== "mouse" || motionOff.matches) return;
    px = e.clientX / W - 0.5;
    py = e.clientY / H - 0.5;
    schedule();
  }
  function leave() {
    px = py = 0;
    schedule();
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  });
  const sizes = new ResizeObserver(resize);
  observer.observe(root);
  sizes.observe(panel);
  sizes.observe(lines[0]);
  window.addEventListener("scroll", schedule, { passive: true });
  root.addEventListener("pointermove", pointer);
  root.addEventListener("pointerleave", leave);
  motionOff.addEventListener("change", resize);
  resize();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    sizes.disconnect();
    window.removeEventListener("scroll", schedule);
    root.removeEventListener("pointermove", pointer);
    root.removeEventListener("pointerleave", leave);
    motionOff.removeEventListener("change", resize);
  };
}
