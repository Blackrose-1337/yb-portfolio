/**
 * Bewegungseffekte: Netzwerk-Hintergrund, Parallax-Ebenen,
 * fliessende Übergänge zwischen Abschnitten, aktive Navigation.
 * Bei "Bewegung reduzieren" im Betriebssystem bleibt alles ruhig.
 */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Code-/Hash-Ebene füllen ---- */
const codeEl = document.getElementById('code');
if (codeEl) {
  const hex = () => Array.from({ length: 64 }, () => '0123456789abcdef'[(Math.random() * 16) | 0]).join('');
  const snippets = ['sha256(', 'POST /timestamp', 'merkle.root', 'await verify(', 'tx.anchor()', '{ "status": 200 }', 'grpc.Stream', 'SELECT * FROM'];
  let lines = '';
  for (let i = 0; i < 140; i++) {
    const pad = ' '.repeat((Math.random() * 40) | 0);
    lines += pad + (Math.random() < 0.35 ? snippets[(Math.random() * snippets.length) | 0] + ' ' : '') + hex() + '\n';
  }
  codeEl.textContent = lines;
}

/* ---- Netzwerk-Hintergrund ---- */
const canvas = document.getElementById('net') as HTMLCanvasElement | null;
const ctx = canvas?.getContext('2d');
if (canvas && ctx) {
  type Node = { x: number; y: number; vx: number; vy: number; r: number; pulse: number };
  let W = 0, H = 0, nodes: Node[] = [];
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const resize = () => {
    W = canvas.width = innerWidth * dpr;
    H = canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + 'px';
    canvas.style.height = innerHeight + 'px';
    const n = Math.round(Math.min(90, (innerWidth * innerHeight) / 16000));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.18 * dpr, vy: (Math.random() - 0.5) * 0.18 * dpr,
      r: (Math.random() * 1.4 + 0.8) * dpr, pulse: Math.random() * Math.PI * 2,
    }));
  };
  resize();
  addEventListener('resize', resize);
  const maxD = 150 * dpr;
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const off = reduce ? 0 : scrollY * 0.05 * dpr;
    for (const p of nodes) {
      if (!reduce) { p.x += p.vx; p.y += p.vy; p.pulse += 0.02; }
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i], ay = (((a.y - off) % H) + H) % H;
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], by = (((b.y - off) % H) + H) % H;
        const d = Math.hypot(a.x - b.x, ay - by);
        if (d < maxD) {
          ctx.strokeStyle = `rgba(56,189,248,${0.16 * (1 - d / maxD)})`;
          ctx.lineWidth = dpr * 0.8;
          ctx.beginPath(); ctx.moveTo(a.x, ay); ctx.lineTo(b.x, by); ctx.stroke();
        }
      }
      ctx.fillStyle = `rgba(148,210,255,${0.35 + 0.25 * Math.sin(a.pulse)})`;
      ctx.beginPath(); ctx.arc(a.x, ay, a.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  draw();
}

/* ---- Parallax-Ebenen + fliessende Übergänge ---- */
if (!reduce) {
  const grid = document.getElementById('grid');
  const code = document.getElementById('code');
  const portrait = document.querySelector<HTMLElement>('.portrait');
  const inners = [...document.querySelectorAll<HTMLElement>('section > .inner')];
  const smooth = (a: number, b: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const update = () => {
    const y = scrollY, vh = innerHeight, mid = vh / 2;
    if (grid) grid.style.transform = `translate3d(0, ${-y * 0.12}px, 0)`;
    if (code) code.style.transform = `translate3d(0, ${-y * 0.28}px, 0)`;
    if (portrait) portrait.style.setProperty('--portrait-par', (y * 0.18).toFixed(1) + 'px');
    for (const el of inners) {
      const r = el.parentElement!.getBoundingClientRect();
      // 0 = Abschnitt in der Bildschirmmitte; >0 kommt von unten, <0 geht nach oben
      const p = r.top > mid ? (r.top - mid) / vh : r.bottom < mid ? (r.bottom - mid) / vh : 0;
      const k = smooth(0.02, 0.55, Math.abs(p));
      el.style.setProperty('--flow-o', (1 - k * 0.85).toFixed(3));
      el.style.setProperty('--flow-y', (p * 90).toFixed(1) + 'px');
      el.style.setProperty('--flow-s', (1 - k * 0.04).toFixed(4));
    }
  };
  let queued = false;
  addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { update(); queued = false; });
  }, { passive: true });
  addEventListener('resize', update);
  update();
}

/* ---- Einblenden, aktive Navigation, Punkte ---- */
const sections = [...document.querySelectorAll<HTMLElement>('main > section')];
const dots = document.querySelector('.dots');
if (dots) {
  for (const s of sections) {
    const a = document.createElement('a');
    a.href = '#' + s.id;
    a.setAttribute('aria-label', s.dataset.label ?? s.id);
    dots.appendChild(a);
  }
}
const links = [...document.querySelectorAll<HTMLAnchorElement>('nav a, .dots a')];
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.classList.add('in');
    links.forEach((l) => l.classList.toggle('active', l.hash === '#' + e.target.id));
  }
}, { threshold: 0.3 });
sections.forEach((s) => io.observe(s));
