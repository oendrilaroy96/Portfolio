import { useEffect, useRef } from 'react';
import { catPeekArt } from './TravelCat';

/*
  The cat peeks in from an edge of the screen every now and then, on every page.
  - Random edge (top, left or right), random spot along it, random gap between visits.
  - From the top he hangs his head down over the edge; from the sides he leans in sideways.
  - His eyes follow the cursor while he is out.
  - Decorative only: aria-hidden, never blocks clicks. Off with reduced motion, and he waits
    while the tab is in the background or the homepage intro is playing.
*/
const ART = catPeekArt('rp');
const VB = { x: -9, w: 26 };
const TOP = -31, EDGE = -19.3, LIP = 1.2;      // drawing rows: ear tips .. just under the eyes, plus a lip for the paws
const FIRST = [5000, 9000], STAY = 3400, GAP = [14000, 30000];
const rand = (a: number, b: number) => a + Math.random() * (b - a);

const RandomPeek = () => {
    const outerRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const outer = outerRef.current, inner = innerRef.current, svg = svgRef.current;
        if (!outer || !inner || !svg) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        svg.querySelector('[data-art]')!.innerHTML = ART;
        const pups = [...svg.querySelectorAll('[data-pup]')];
        let rot = 0, timer = 0, hideTimer = 0;

        const move = (e: PointerEvent) => {
            const r = svg.getBoundingClientRect();
            if (!r.width) return;
            const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
            const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260), a = (rot * Math.PI) / 180;
            // the head is rotated, so turn the screen direction back into the drawing's own directions
            const lx = (dx * Math.cos(a) + dy * Math.sin(a)) / d, ly = (-dx * Math.sin(a) + dy * Math.cos(a)) / d;
            pups.forEach((p) => p.setAttribute('transform', `translate(${(lx * 0.5 * k).toFixed(2)} ${(ly * 0.28 * k).toFixed(2)})`));
        };
        window.addEventListener('pointermove', move, { passive: true });

        const hide = () => {
            inner.style.transition = 'transform .35s ease-in';
            inner.style.transform = 'translateY(108%)';
            timer = window.setTimeout(show, rand(GAP[0], GAP[1]));
        };
        const show = () => {
            // not while the tab is hidden or the intro is covering the page
            if (document.hidden || document.body.style.overflow === 'hidden') { timer = window.setTimeout(show, 3000); return; }
            const vw = window.innerWidth, vh = window.innerHeight;
            const U = vw < 640 ? 3.4 : 4.4, W = VB.w * U, H = (EDGE - TOP + LIP) * U;
            const edge = (['top', 'left', 'right'] as const)[Math.floor(Math.random() * 3)];
            let left = 0, top = 0;
            if (edge === 'top') {
                // keep clear of the logo in the middle of the header
                const fx = Math.random() < 0.5 ? rand(0.16, 0.36) : rand(0.64, 0.84);
                rot = 180; left = fx * vw - W / 2; top = 0;
            } else {
                rot = edge === 'left' ? 90 : -90;
                top = rand(0.28, 0.7) * vh - H / 2;
                left = edge === 'left' ? H / 2 - W / 2 : vw - H / 2 - W / 2;
            }
            outer.style.cssText = `left:${left.toFixed(0)}px;top:${top.toFixed(0)}px;width:${W}px;height:${H}px;transform:rotate(${rot}deg);visibility:visible`;
            inner.style.transition = 'none';
            inner.style.transform = 'translateY(108%)';
            void inner.offsetHeight;                                   // restart the slide from hidden
            inner.style.transition = 'transform .6s cubic-bezier(.34,1.5,.64,1)';
            inner.style.transform = 'translateY(0)';
            hideTimer = window.setTimeout(hide, STAY);
        };
        timer = window.setTimeout(show, rand(FIRST[0], FIRST[1]));
        return () => { window.clearTimeout(timer); window.clearTimeout(hideTimer); window.removeEventListener('pointermove', move); };
    }, []);

    return (
        <div ref={outerRef} aria-hidden="true" className="fixed z-[110] pointer-events-none" style={{ visibility: 'hidden' }}>
            <div ref={innerRef} style={{ transform: 'translateY(108%)' }}>
                <svg ref={svgRef} viewBox={`${VB.x} ${TOP} ${VB.w} ${EDGE - TOP + LIP}`} className="block w-full h-auto">
                    <g data-art />
                    {[-5.3, 5.3].map((x) => (
                        <g key={x}>
                            <ellipse cx={x} cy={EDGE + 0.1} rx="2.15" ry="1.35" fill="#FFFBF4" stroke="#D9C2A2" strokeWidth=".22" />
                            <path d={`M${x - 0.7} ${EDGE + 1} v-.9 M${x + 0.7} ${EDGE + 1} v-.9`} stroke="#CDB497" strokeWidth=".24" strokeLinecap="round" />
                        </g>
                    ))}
                </svg>
            </div>
        </div>
    );
};

export default RandomPeek;
