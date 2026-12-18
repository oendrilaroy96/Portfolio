import { useEffect, useRef } from 'react';
import { catArt, makeWalkPose, trackEyes } from './TravelCat';

/*
  The cat that walks along the top edge of the footer as you scroll down to it.
  - Scroll-driven: he comes in from the left as the footer appears and reaches the right side
    when the page ends, then sits down. Scroll back up and he turns round and walks back.
  - Same drawing and walk as the cat on the homepage. Eyes follow the cursor.
  - Decorative only (aria-hidden). Hidden with reduced motion.
*/
const ART = catArt('fc');
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

const FooterCat = () => {
    const boxRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const box = boxRef.current, svg = svgRef.current;
        if (!box || !svg) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { box.style.display = 'none'; return; }
        const walk = svg.querySelector('[data-walk]')!, sit = svg.querySelector('[data-sit]')!;
        walk.innerHTML = ART.walk; sit.innerHTML = ART.sit;
        const pose = makeWalkPose(walk);
        const stopEyes = trackEyes(svg);

        let raf = 0, lastY = window.scrollY, dirTarget = 1, dir = 1, dirRaf = 0;
        const draw = () => {
            raf = 0;
            const r = box.getBoundingClientRect(), vh = window.innerHeight, vw = box.clientWidth;
            const H = vw < 640 ? 72 : 96, W = (23 / 30.5) * H;
            svg.style.height = `${H}px`;
            // how much page is left below the footer's top edge = how far the reader can still scroll
            const below = document.documentElement.scrollHeight - (r.bottom + window.scrollY);
            const range = Math.max(160, Math.min(below, vh * 0.9) - 24);
            const p = clamp((vh - r.bottom) / range);
            if (p <= 0) { svg.style.opacity = '0'; return; }
            svg.style.opacity = '1';
            const x0 = -W * 1.6, x1 = vw * 0.86 - W / 2;
            const SIT_AT = 0.94;
            if (p < SIT_AT) {
                const x = lerp(x0, x1, p / SIT_AT);
                sit.setAttribute('opacity', '0'); walk.setAttribute('opacity', '1');
                pose(((x - x0) / H) * 1.5, 0);
                // dir eases 1 -> -1 when the reader scrolls back up, so he turns round instead of walking backwards
                walk.setAttribute('transform', `translate(1.5 1) scale(${(dir * 0.86).toFixed(3)} 0.86)`);
                svg.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
            } else {
                const s = clamp((p - SIT_AT) / (1 - SIT_AT));
                walk.setAttribute('opacity', '0'); sit.setAttribute('opacity', '1');
                sit.setAttribute('transform', `scale(${lerp(1.08, 1, s).toFixed(3)} ${lerp(0.86, 1, s).toFixed(3)})`);
                svg.style.transform = `translate3d(${x1.toFixed(1)}px, 0, 0)`;
            }
        };
        const easeDir = () => {
            dir += (dirTarget - dir) * 0.22;
            if (Math.abs(dirTarget - dir) < 0.02) { dir = dirTarget; dirRaf = 0; draw(); return; }
            draw();
            dirRaf = requestAnimationFrame(easeDir);
        };
        const onScroll = () => {
            const y = window.scrollY, dy = y - lastY;
            if (Math.abs(dy) > 2) {
                const t = dy > 0 ? 1 : -1;
                if (t !== dirTarget) { dirTarget = t; if (!dirRaf) dirRaf = requestAnimationFrame(easeDir); }
                lastY = y;
            }
            if (!raf) raf = requestAnimationFrame(draw);
        };
        draw();
        const t1 = window.setTimeout(draw, 400);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(raf); cancelAnimationFrame(dirRaf); window.clearTimeout(t1); stopEyes();
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    return (
        // zero-height strip sitting exactly on the footer's top edge; the cat stands on it
        <div ref={boxRef} aria-hidden="true" className="relative z-20 h-0 w-full pointer-events-none">
            <div className="absolute bottom-0 inset-x-0 h-36 overflow-hidden">
                <svg ref={svgRef} viewBox="-9.5 -29 23 30.5" overflow="visible" className="absolute bottom-0 left-0 w-auto block will-change-transform" style={{ opacity: 0 }}>
                    <g data-sit opacity="0" />
                    <g data-walk opacity="0" />
                </svg>
            </div>
        </div>
    );
};

export default FooterCat;
