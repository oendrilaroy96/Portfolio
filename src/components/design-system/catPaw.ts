/*
  Cat paw for primary buttons (original code).

  When the cursor comes near the button, a tabby paw peeks out from behind the side
  the cursor is on, reaches for it, bops the button three times (claws out), then
  swipes back. From below it bonks the button up from underneath.

  - Two SVG layers: one behind the button (arm + paw) and one in front (paw only,
    used while it bops on top), so the arm always stays behind the button.
  - Keyboard focus or a tap plays one round.
  - Off for reduced motion. Paused when the button is off screen or the tab is hidden.
  - Purely decorative: aria-hidden and pointer-events: none.
*/

type Pt = { x: number; y: number };
type Zone = 'left' | 'right' | 'bottom';

const NS = 'http://www.w3.org/2000/svg';
const PAD = 120; // the overlays reach this far past the button
const COL = { fur: '#EDB07A', stripe: '#CF7F45', sock: '#FBF1E4', line: '#B9774A', bean: '#EBA5A0', claw: '#ffffff' };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const P = (x: number, y: number): Pt => ({ x, y });
const mixP = (a: Pt, b: Pt, u: number) => P(mix(a.x, b.x, u), mix(a.y, b.y, u));
const inOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const outCubic = (u: number) => 1 - Math.pow(1 - u, 3);
const inCubic = (u: number) => u * u * u;
const outBack = (u: number, s = 2.2) => 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2);
const seg = (t: number, a: number, d: number) => clamp((t - a) / d);

// timeline (ms)
const T = { peek: 240, wiggle: 200, reach: 320, track: 220, bop: 270, bops: 3, back: 320, cool: 900 };
const T_BOPS = T.peek + T.wiggle + T.reach + T.track;
const T_BACK = T_BOPS + T.bop * T.bops;
const T_END = T_BACK + T.back;
const ZONE = 80; // how close the cursor has to be (px)

// paw drawn pointing up (-y), palm centre at 0,0
const PAW_SVG = `
  <path d="M-11 6 C-14 10 -12 15 -8 15.5 C-6 18.5 -1 18.5 1 16.5 C4 18.5 9 17.5 9.5 14 C13.5 13 14 8 11 6 Z" fill="${COL.sock}" stroke="${COL.line}" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M-12 2 C-13 -8 -7 -13 0 -13 C7 -13 13 -8 12 2 C11.5 9 6 12 0 12 C-6 12 -11.5 9 -12 2 Z" fill="${COL.sock}" stroke="${COL.line}" stroke-width="1.3"/>
  <g class="cp__claws" fill="${COL.claw}" stroke="${COL.line}" stroke-width=".6" stroke-linejoin="round">
    <path d="M-10.5 -14 l-1.2 -5 l3.2 3.6Z"/><path d="M-4 -19 l-.6 -5 l2.6 4.2Z"/><path d="M4 -19 l.6 -5 l-2.6 4.2Z"/><path d="M10.5 -14 l1.2 -5 l-3.2 3.6Z"/>
  </g>
  <g fill="${COL.sock}" stroke="${COL.line}" stroke-width="1.2">
    <circle cx="-9.4" cy="-10" r="4.6"/><circle cx="-3.4" cy="-14.6" r="4.6"/><circle cx="3.4" cy="-14.6" r="4.6"/><circle cx="9.4" cy="-10" r="4.6"/>
  </g>
  <g fill="${COL.bean}">
    <path d="M-5.5 -1 C-5.5 -5.5 5.5 -5.5 5.5 -1 C5.5 3.5 2 5 0 3.6 C-2 5 -5.5 3.5 -5.5 -1Z"/>
    <ellipse cx="-9.4" cy="-10" rx="2.3" ry="2.6"/><ellipse cx="-3.4" cy="-14.6" rx="2.3" ry="2.6"/>
    <ellipse cx="3.4" cy="-14.6" rx="2.3" ry="2.6"/><ellipse cx="9.4" cy="-10" rx="2.3" ry="2.6"/>
  </g>
  <ellipse cx="-2.2" cy="-2.6" rx="1.8" ry=".9" fill="#fff" opacity=".75"/>`;

function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}, parent?: Element) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, String(attrs[k]));
    if (parent) parent.appendChild(e);
    return e;
}

// a bendy, tapered arm from shoulder s to wrist w, plus three tabby stripes
function armShape(s: Pt, w: Pt, bend: number, w0 = 22, w1 = 16) {
    const dx = w.x - s.x, dy = w.y - s.y, len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const c1 = P(s.x + dx * 0.35 + nx * bend, s.y + dy * 0.35 + ny * bend);
    const c2 = P(s.x + dx * 0.7 + nx * bend * 0.5, s.y + dy * 0.7 + ny * bend * 0.5);
    const at = (t: number) => {
        const m = 1 - t;
        return P(
            m * m * m * s.x + 3 * m * m * t * c1.x + 3 * m * t * t * c2.x + t * t * t * w.x,
            m * m * m * s.y + 3 * m * m * t * c1.y + 3 * m * t * t * c2.y + t * t * t * w.y,
        );
    };
    const N = 16, L: Pt[] = [], R: Pt[] = [], pts: { p: Pt; tx: number; ty: number; hw: number }[] = [];
    for (let i = 0; i <= N; i++) {
        const t = i / N, p = at(t), q = at(Math.min(1, t + 0.02)), r = at(Math.max(0, t - 0.02));
        let tx = q.x - r.x, ty = q.y - r.y;
        const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
        const hw = mix(w0, w1, t) / 2;
        L.push(P(p.x - ty * hw, p.y + tx * hw)); R.push(P(p.x + ty * hw, p.y - tx * hw)); pts.push({ p, tx, ty, hw });
    }
    const f = (p: Pt) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    let d = `M${f(L[0])}`;
    L.slice(1).forEach((p) => (d += ` L${f(p)}`));
    d += ` A${(w1 / 2).toFixed(1)} ${(w1 / 2).toFixed(1)} 0 0 1 ${f(R[N])}`;
    R.slice(0, -1).reverse().forEach((p) => (d += ` L${f(p)}`));
    d += ` A${(w0 / 2).toFixed(1)} ${(w0 / 2).toFixed(1)} 0 0 1 ${f(L[0])} Z`;
    let st = '';
    [0.3, 0.5, 0.7].forEach((t) => {
        const { p, tx, ty, hw } = pts[Math.round(t * N)], a = hw * 0.85;
        st += `M${f(P(p.x - ty * a, p.y + tx * a))} Q${f(P(p.x + tx * 3, p.y + ty * 3))} ${f(P(p.x + ty * a, p.y - tx * a))} `;
    });
    return { d, st };
}

export function attachCatPaw(root: HTMLElement, btn: HTMLElement): () => void {
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

    const back = el('svg', { class: 'cp__svg cp__svg--back', 'aria-hidden': 'true', focusable: 'false' });
    const front = el('svg', { class: 'cp__svg cp__svg--front', 'aria-hidden': 'true', focusable: 'false' });
    root.prepend(back); root.append(front);

    const uid = Math.random().toString(36).slice(2, 8);
    const shadow = (id: string, svg: SVGSVGElement) => {
        const fl = el('filter', { id, x: '-50%', y: '-50%', width: '200%', height: '200%' }, el('defs', {}, svg));
        el('feDropShadow', { dx: 0, dy: 2.5, stdDeviation: 2, 'flood-color': '#5a3015', 'flood-opacity': 0.22 }, fl);
    };
    shadow(`cpb${uid}`, back); shadow(`cpf${uid}`, front);

    const gBack = el('g', { filter: `url(#cpb${uid})` }, back);
    const arm = el('path', { fill: COL.fur, stroke: COL.line, 'stroke-width': 1.1, 'stroke-opacity': 0.55 }, gBack);
    const stripes = el('path', { fill: 'none', stroke: COL.stripe, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, gBack);
    const pawB = el('g', {}, gBack); pawB.innerHTML = PAW_SVG;
    const gFront = el('g', { filter: `url(#cpf${uid})` }, front);
    const pawF = el('g', {}, gFront); pawF.innerHTML = PAW_SVG;
    const claws = [pawB, pawF].map((g) => g.querySelector<SVGGElement>('.cp__claws')!);
    claws.forEach((c) => (c.style.transformOrigin = '0 -12px'));
    gBack.style.display = 'none'; gFront.style.display = 'none';

    let W = btn.offsetWidth, H = btn.offsetHeight;
    const ro = new ResizeObserver(() => { W = btn.offsetWidth; H = btn.offsetHeight; });
    ro.observe(btn);

    const st = { hover: false, cur: P(0, 0), zone: 'right' as Zone, t0: -1, bops: [] as Pt[], coolUntil: 0, onScreen: true };

    const pickZone = (c: Pt): Zone => (c.y > H + 2 ? 'bottom' : c.x < W / 2 ? 'left' : 'right');
    const shoulder = (z: Zone) => (z === 'left' ? P(28, H * 0.55) : z === 'right' ? P(W - 28, H * 0.55) : P(clamp(st.cur.x, 40, W - 40), H * 0.4));
    const peekPt = (z: Zone) => (z === 'left' ? P(-10, H * 0.5) : z === 'right' ? P(W + 10, H * 0.5) : P(clamp(st.cur.x, 40, W - 40), H + 12));
    const reachPt = (z: Zone) => {
        const s = shoulder(z), c = st.cur;
        let dx = c.x - s.x, dy = c.y - s.y;
        if (z === 'left') dx = Math.min(dx, -30);
        if (z === 'right') dx = Math.max(dx, 30);
        if (z === 'bottom') dy = Math.max(dy, 30);
        const d = Math.hypot(dx, dy) || 1, r = Math.min(d, z === 'bottom' ? 70 : 88);
        return P(s.x + (dx / d) * r, s.y + (dy / d) * r);
    };
    const newBops = (z: Zone) => Array.from({ length: T.bops }, (_, i) => {
        if (z === 'bottom') return P(clamp(st.cur.x + (Math.random() - 0.5) * 40, 34, W - 34), H + 4);
        const edge = z === 'left' ? 30 : W - 30, inward = z === 'left' ? 1 : -1;
        return P(edge + inward * (i * 14 + Math.random() * 16), 4 + Math.random() * 6);
    });
    const start = (now: number) => { st.t0 = now; st.zone = pickZone(st.cur); st.bops = newBops(st.zone); };

    const onMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        const r = btn.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        const inside = x > -ZONE && x < W + ZONE && y > -ZONE && y < H + ZONE;
        st.hover = inside;
        if (!inside) return;
        st.cur = P(x, y);
        if (st.t0 < 0 && performance.now() > st.coolUntil) start(performance.now());
    };
    const onFocus = () => { if (btn.matches(':focus-visible') && st.t0 < 0) { st.cur = P(W + 50, H * 0.4); start(performance.now()); } };
    const onDown = (e: PointerEvent) => { if (e.pointerType === 'touch' && st.t0 < 0) { st.cur = P(W + 50, -10); start(performance.now()); } };
    window.addEventListener('pointermove', onMove, { passive: true });
    btn.addEventListener('focus', onFocus);
    btn.addEventListener('pointerdown', onDown);
    const io = new IntersectionObserver(([en]) => { st.onScreen = en.isIntersecting; });
    io.observe(root);

    let raf = 0;
    const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (!st.onScreen || document.hidden) return;
        if (st.t0 < 0) {
            if (st.hover && now > st.coolUntil) start(now);
            else return;
        }
        let show = true, front = false, press = 0, lift = 0, clawOut = 0, squash = 1, paw = P(0, 0);
        const z = st.zone, s = shoulder(z), t = now - st.t0;
        const pk = peekPt(z), rc = reachPt(z), out = z === 'left' ? -1 : 1;

        if (t < T.peek) {                                            // 1. peek out from behind
            paw = mixP(s, pk, outCubic(seg(t, 0, T.peek)));
        } else if (t < T.peek + T.wiggle) {                          // 2. wiggle at the edge
            const u = seg(t, T.peek, T.wiggle);
            paw = P(pk.x + Math.sin(u * Math.PI * 3) * 2 * out, pk.y - Math.sin(u * Math.PI) * 3);
        } else if (t < T_BOPS - T.track) {                           // 3. reach for the cursor
            paw = mixP(pk, rc, outBack(seg(t, T.peek + T.wiggle, T.reach)));
        } else if (t < T_BOPS) {                                     // 4. hover near the cursor
            const u = seg(t, T_BOPS - T.track, T.track);
            paw = P(rc.x, rc.y - Math.sin(u * Math.PI) * 3);
        } else if (t < T_BACK) {                                     // 5. three bops
            const k = Math.min(T.bops - 1, Math.floor((t - T_BOPS) / T.bop)), u = (t - T_BOPS - k * T.bop) / T.bop;
            const from = k === 0 ? rc : st.bops[k - 1], to = st.bops[k];
            if (u < 0.55) {
                const v = inOut(u / 0.55);
                paw = mixP(from, to, v); paw.y -= Math.sin(v * Math.PI) * (z === 'bottom' ? -6 : 16); clawOut = v;
            } else {
                const v = (u - 0.55) / 0.45, hit = Math.sin(v * Math.PI);
                paw = P(to.x, to.y + (z === 'bottom' ? -hit * 3 : hit * 2)); squash = 1 - hit * 0.16; clawOut = 1 - v * 0.6;
                if (z === 'bottom') lift = hit; else press = hit;
            }
            front = z !== 'bottom';
        } else if (t < T_END) {                                      // 6. swipe back behind the button
            const u = seg(t, T_BACK, T.back), last = st.bops[T.bops - 1];
            if (u < 0.45) {
                const v = inOut(u / 0.45);
                paw = mixP(last, pk, v); paw.y -= Math.sin(v * Math.PI) * (z === 'bottom' ? 0 : 12); front = z !== 'bottom' && v < 0.5;
            } else paw = mixP(pk, s, inCubic((u - 0.45) / 0.55));
        } else {
            st.t0 = -1; st.coolUntil = now + T.cool; show = false;
        }

        if (show) {
            let ang = (Math.atan2(paw.y - s.y, paw.x - s.x) * 180) / Math.PI + 90;
            if (front) ang = z === 'left' ? 160 : 200; // palm down onto the button
            const o = P(paw.x + PAD, paw.y + PAD), so = P(s.x + PAD, s.y + PAD);
            const bend = (z === 'left' ? -1 : 1) * Math.min(14, Math.hypot(paw.x - s.x, paw.y - s.y) * 0.18);
            const a = armShape(so, o, bend);
            arm.setAttribute('d', a.d); stripes.setAttribute('d', a.st);
            const tf = `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${(1.28 / squash).toFixed(3)} ${(1.28 * squash).toFixed(3)})`;
            pawB.setAttribute('transform', tf); pawF.setAttribute('transform', tf);
            claws.forEach((c) => { c.style.transform = `scale(${clawOut.toFixed(2)})`; c.style.opacity = clawOut > 0.05 ? '1' : '0'; });
        }
        gBack.style.display = show ? '' : 'none';
        pawB.style.display = show && !front ? '' : 'none';
        gFront.style.display = show && front ? '' : 'none';
        root.style.setProperty('--cp-press', press.toFixed(3));
        root.style.setProperty('--cp-lift', lift.toFixed(3));
    };
    raf = requestAnimationFrame(frame);

    return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onMove);
        btn.removeEventListener('focus', onFocus);
        btn.removeEventListener('pointerdown', onDown);
        io.disconnect(); ro.disconnect();
        back.remove(); front.remove();
        root.style.removeProperty('--cp-press'); root.style.removeProperty('--cp-lift');
    };
}
