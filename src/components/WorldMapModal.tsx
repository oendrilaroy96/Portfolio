import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { COUNTRIES, LABELS, MAP_H, MAP_W } from '../assets/worldCountries';

/*
  "Mark your spot": a watercolour world map where a visitor drops a pin.
  The countries are real geography (Natural Earth, see assets/worldCountries.ts), coloured by region like a
  printed poster. The projection is equirectangular with its left edge at 170°W and a 1.5x vertical stretch:
      x = ((lon + 170) wrapped to 0..360) * 5      y = (94 - lat) * 5 * 1.5
  Pins are stored as lon/lat, so they can move to a shared backend later without redrawing anything.
  For now they live in this browser's localStorage (see pinStore below) — swap those two functions
  for a fetch() to share pins between visitors.
*/

type Pin = { id: string; lon: number; lat: number; mine?: boolean };

const KEY = 'spot-pins';
const PX = MAP_W / 360;
const VS = 1.5;
const TOP = 94; // a little empty sky above the northernmost land (84°N)
const SHIFT = (TOP - 84) * PX * VS; // the hand-placed drawings below were laid out for TOP = 84

const pinStore = {
    load(): Pin[] {
        try { return JSON.parse(window.localStorage.getItem(KEY) || '[]'); } catch { return []; }
    },
    save(pins: Pin[]) {
        try { window.localStorage.setItem(KEY, JSON.stringify(pins)); } catch { /* storage blocked */ }
    },
};

const toXY = (lon: number, lat: number) => ({
    x: ((((lon + 170) % 360) + 360) % 360) * PX,
    y: (TOP - Math.max(-78, Math.min(TOP, lat))) * PX * VS,
});
const toLonLat = (x: number, y: number) => {
    let lon = x / PX - 170;
    if (lon > 180) lon -= 360;
    return { lon, lat: TOP - y / (PX * VS) };
};

const INK = '#2c3e57';

/* small illustrations scattered over the oceans, drawn in the same soft palette */
const Sailboat = ({ x, y, k = 1.6 }: { x: number; y: number; k?: number }) => (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity="0.95">
        <path d="M-20,2 L20,2 L13,10 L-13,10Z" fill="#9a7b5c" />
        <path d="M-1,0 L-1,-38 L-18,-3Z" fill="#fbfaf6" stroke="#b7c0cb" strokeWidth="0.6" />
        <path d="M2,0 L2,-44 L19,-3Z" fill="#f2e8d6" stroke="#b7c0cb" strokeWidth="0.6" />
        <path d="M-26,13 q6,-3 12,0 t12,0 t12,0 t12,0" fill="none" stroke="#9fb9d1" strokeWidth="1.2" />
    </g>
);
const Whale = ({ x, y, k = 1, flip = false }: { x: number; y: number; k?: number; flip?: boolean }) => (
    <g transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k})`} opacity="0.9">
        <path d="M0,0 C10,-14 44,-16 66,-3 C72,-14 80,-17 88,-12 C82,-6 79,-1 77,4 C54,18 18,16 0,0Z" fill="#6c91b8" />
        <path d="M14,6 C34,12 58,10 72,3 C56,16 28,17 14,6Z" fill="#cfdeeb" />
        <circle cx="14" cy="-2" r="1.6" fill={INK} />
    </g>
);
const Penguin = ({ x, y }: { x: number; y: number }) => (
    <g transform={`translate(${x} ${y})`}>
        <ellipse cx="0" cy="0" rx="8" ry="14" fill="#33465f" />
        <ellipse cx="0" cy="3" rx="5" ry="10" fill="#f7f6f1" />
        <path d="M-2,-8 L4,-6 L-2,-4Z" fill="#e9a04a" />
        <circle cx="-3" cy="-9" r="1.1" fill="#fff" />
    </g>
);
const Pine = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
        <rect x="-1.6" y="0" width="3.2" height="7" fill="#6b5640" />
        <path d="M0,-30 L9,-12 L4,-12 L11,2 L-11,2 L-4,-12 L-9,-12Z" fill="#4d7a52" />
    </g>
);
const Compass = ({ x, y }: { x: number; y: number }) => (
    <g transform={`translate(${x} ${y})`}>
        <circle r="56" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.8" />
        <circle r="48" fill="none" stroke={INK} strokeWidth="0.6" opacity="0.6" />
        <polygon points="0,-46 5,-5 46,0 5,5 0,46 -5,5 -46,0 -5,-5" fill="#7f95b2" transform="rotate(45)" opacity="0.75" />
        <polygon points="0,-66 9,-9 66,0 9,9 0,66 -9,9 -66,0 -9,-9" fill={INK} />
        <polygon points="0,-66 9,-9 0,0 -9,-9" fill="#fff" opacity="0.18" />
        <circle r="5" fill="#f6f9fb" stroke={INK} strokeWidth="1.2" />
        <g fontFamily="Fraunces, serif" fontSize="19" fill={INK} textAnchor="middle">
            <text y="-76">N</text><text y="90">S</text><text x="-82" y="7">W</text><text x="82" y="7">E</text>
        </g>
    </g>
);

const PIN_PATH = 'M0,0 C-3,-9 -11,-14 -11,-23 A11,11 0 1 1 11,-23 C11,-14 3,-9 0,0 Z';

const WorldMapModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
    const [pins, setPins] = useState<Pin[]>(() => pinStore.load());
    const svgRef = useRef<SVGSVGElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const mine = pins.find((p) => p.mine);
    const [query, setQuery] = useState('');
    const [busy, setBusy] = useState(false);
    const [note, setNote] = useState('');

    useEffect(() => {
        if (!open) return;
        closeRef.current?.focus();
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
    }, [open, onClose]);

    const update = (next: Pin[]) => { setPins(next); pinStore.save(next); };

    const setMine = (lon: number, lat: number) =>
        update([...pins.filter((p) => !p.mine), { id: `me-${Date.now()}`, lon, lat, mine: true }]);

    // Place name -> coordinates, using OpenStreetMap's free Nominatim search (the typed text is sent to them).
    const search = async (e: React.FormEvent) => {
        e.preventDefault();
        const q = query.trim();
        if (!q || busy) return;
        setBusy(true); setNote('');
        try {
            const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(q)}`, { headers: { Accept: 'application/json' } });
            const [hit] = (await r.json()) as { lat: string; lon: string; display_name: string }[];
            if (!hit) setNote('Couldn\u2019t find that place. Try a city or country name.');
            else { setMine(parseFloat(hit.lon), parseFloat(hit.lat)); setNote(`Pinned ${hit.display_name.split(',').slice(0, 2).join(',')}`); }
        } catch { setNote('Search isn\u2019t available right now. You can click the map instead.'); }
        setBusy(false);
    };

    const locate = () => {
        if (!navigator.geolocation) { setNote('Your browser can\u2019t share a location. Click the map instead.'); return; }
        setBusy(true); setNote('');
        navigator.geolocation.getCurrentPosition(
            (pos) => { setMine(pos.coords.longitude, pos.coords.latitude); setNote('Pinned your current location'); setBusy(false); },
            () => { setNote('Location is blocked. Search a place or click the map instead.'); setBusy(false); },
            { timeout: 10000 },
        );
    };

    const place = (e: React.MouseEvent<SVGSVGElement>) => {
        const svg = svgRef.current;
        if (!svg) return;
        const r = svg.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * MAP_W;
        const y = ((e.clientY - r.top) / r.height) * MAP_H;
        const { lon, lat } = toLonLat(x, y);
        setMine(lon, lat); setNote('');
    };

    const count = pins.length;

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[400] flex flex-col items-center justify-center gap-4 bg-[#ddd7ca]/70 backdrop-blur-xl p-3 sm:p-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={onClose}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Pin where you're visiting from"
                >
                    <div
                        className="flex w-[min(96vw,calc((100vh-9rem)*1.4))] flex-col gap-1"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center gap-2">
                            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-white/70 p-1.5 pl-3.5 shadow-sm backdrop-blur">
                                <svg className="shrink-0" width="12" height="16" viewBox="-12 -35 24 37" aria-hidden="true"><path d={PIN_PATH} fill="#c7392f" /><circle cx="0" cy="-23" r="4.5" fill="#fff" /></svg>
                                <div className="hidden shrink-0 leading-tight sm:block">
                                    <p className="font-sans text-xs font-medium text-[#33302b]">
                                        {mine ? 'Your pin is on the map' : 'Pin where you\u2019re visiting from'}
                                    </p>
                                    <p className="font-sans text-[11px] text-[#8a867f]">
                                        {count} {count === 1 ? 'visitor' : 'visitors'} pinned
                                        {mine && (
                                            <>
                                                <span aria-hidden="true"> · </span>
                                                <button type="button" onClick={() => update(pins.filter((p) => !p.mine))} className="underline underline-offset-2 hover:text-[#33302b]">Remove</button>
                                            </>
                                        )}
                                    </p>
                                </div>
                                <form onSubmit={search} className="ml-auto flex min-w-0 flex-1 items-center gap-1 rounded-xl border border-[#e6e0d3] bg-white/85 py-1 pl-3 pr-1 sm:max-w-sm">
                                    <svg className="shrink-0 text-[#9a968d]" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
                                    <input
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                        placeholder="Search a city or country"
                                        aria-label="Search a place to pin"
                                        className="min-w-0 flex-1 bg-transparent px-1 font-sans text-[13px] text-[#33302b] placeholder:text-[#a29e94] outline-none"
                                    />
                                    <button type="submit" disabled={busy || !query.trim()} className="rounded-lg bg-[#33302b] px-3 py-1.5 font-sans text-[11px] font-medium text-white transition-opacity disabled:opacity-35">
                                        {busy ? '…' : 'Pin it'}
                                    </button>
                                    <button type="button" onClick={locate} disabled={busy} title="Use my current location" aria-label="Use my current location" className="grid h-7 w-7 place-items-center rounded-lg text-[#5f5b53] hover:bg-[#f1ede4] disabled:opacity-40">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2" /><circle cx="12" cy="12" r="7.5" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></svg>
                                    </button>
                                </form>
                            </div>
                            <button
                                ref={closeRef}
                                type="button"
                                onClick={onClose}
                                aria-label="Close map"
                                className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/70 text-[#33302b] shadow-sm backdrop-blur transition-transform hover:scale-105"
                            >
                                <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M2 2l10 10M12 2 2 12" /></svg>
                            </button>
                        </div>
                        <p role="status" className="min-h-4 px-2 font-sans text-[11px] text-[#6b6962]">{note}</p>
                    </div>

                    <motion.div
                        className="w-[min(96vw,calc((100vh-9rem)*1.4))] drop-shadow-[0_18px_30px_rgba(60,50,30,0.28)]"
                        initial={{ opacity: 0, y: 24, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.98 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <svg
                            ref={svgRef}
                            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
                            className="block w-full h-auto cursor-crosshair select-none rounded-2xl"
                            onClick={place}
                            role="img"
                            aria-label="World map. Click to place your pin."
                        >
                            <defs>
                                {/* watercolour: ragged edges plus pale blotches where the paint pooled thin */}
                                <filter id="wc" x="-2%" y="-2%" width="104%" height="104%">
                                    <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="4" result="n" />
                                    <feDisplacementMap in="SourceGraphic" in2="n" scale="6" result="d" />
                                    <feTurbulence type="fractalNoise" baseFrequency="0.011 0.016" numOctaves="3" seed="9" result="b" />
                                    <feColorMatrix in="b" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.4 0.88" result="w" />
                                    <feComposite in="w" in2="d" operator="in" result="wl" />
                                    <feMerge><feMergeNode in="d" /><feMergeNode in="wl" /></feMerge>
                                </filter>
                                <filter id="clouds" x="0" y="0" width="100%" height="100%">
                                    <feTurbulence type="fractalNoise" baseFrequency="0.0035 0.0055" numOctaves="4" seed="12" />
                                    <feColorMatrix values="0 0 0 0 0.70  0 0 0 0 0.82  0 0 0 0 0.92  0 0 0 1.7 -0.78" />
                                </filter>
                                <filter id="grain" x="0" y="0" width="100%" height="100%">
                                    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" />
                                    <feColorMatrix values="0 0 0 0 0.42  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 0.07 0" />
                                </filter>
                                <radialGradient id="vignette" cx="50%" cy="50%" r="75%">
                                    <stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#dfe8ef" stopOpacity="0.55" />
                                </radialGradient>
                            </defs>

                            <rect width={MAP_W} height={MAP_H} fill="#f7fafb" />
                            <rect width={MAP_W} height={MAP_H} filter="url(#clouds)" opacity="0.75" pointerEvents="none" />
                            <rect width={MAP_W} height={MAP_H} fill="url(#vignette)" pointerEvents="none" />

                            {/* countries */}
                            <g filter="url(#wc)" strokeLinejoin="round">
                                {COUNTRIES.map((c) => (
                                    <path key={c.n} d={c.d} fill={c.f} stroke="#6f5d48" strokeOpacity="0.38" strokeWidth="0.9" />
                                ))}
                            </g>

                            {/* pine trees and mountains */}
                            <g pointerEvents="none" transform={`translate(0 ${SHIFT})`}>
                                <Pine x={190} y={318} k={1.2} /><Pine x={228} y={340} k={1} />
                                <Pine x={1445} y={845} k={0.9} /><Pine x={1500} y={868} k={0.8} />
                                <path d="M1000,1155 l28,-34 l14,16 l22,-30 l34,48Z" fill="#cdd9e3" stroke="#aebdcb" strokeWidth="1" />
                                <path d="M1056,1107 l-8,10 l8,-4 l8,6Z" fill="#fff" />
                                <path d="M1070,1160 l22,-26 l12,12 l16,-20 l26,34Z" fill="#d6e0e9" stroke="#aebdcb" strokeWidth="1" />
                            </g>

                            {/* ocean names */}
                            <g transform={`translate(0 ${SHIFT})`} fontFamily="Fraunces, serif" fill="#3d587a" textAnchor="middle" fontSize="17" letterSpacing="2.4" pointerEvents="none">
                                <text x="215" y="92" fontSize="15">ARCTIC OCEAN</text>
                                <text x="110" y="440">NORTH<tspan x="110" dy="21">PACIFIC</tspan><tspan x="110" dy="21">OCEAN</tspan></text>
                                <text x="170" y="810">SOUTH<tspan x="170" dy="21">PACIFIC</tspan><tspan x="170" dy="21">OCEAN</tspan></text>
                                <text x="660" y="430">NORTH<tspan x="660" dy="21">ATLANTIC</tspan><tspan x="660" dy="21">OCEAN</tspan></text>
                                <text x="745" y="800">SOUTH<tspan x="745" dy="21">ATLANTIC</tspan><tspan x="745" dy="21">OCEAN</tspan></text>
                                <text x="1265" y="760">INDIAN<tspan x="1265" dy="21">OCEAN</tspan></text>
                                <text x="1690" y="430">NORTH<tspan x="1690" dy="21">PACIFIC</tspan><tspan x="1690" dy="21">OCEAN</tspan></text>
                                <text x="760" y="1075" fontSize="15">SOUTHERN OCEAN</text>
                            </g>

                            {/* country names */}
                            <g fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="600" fill="#33445c" textAnchor="middle" letterSpacing="1" pointerEvents="none">
                                {LABELS.map((l) => (
                                    <text key={l.t + l.x} x={l.x} y={l.y} fontSize={l.t === '(DENMARK)' ? 8.5 : l.t === 'ANTARCTICA' ? 17 : l.t.length > 12 ? 10.5 : 13}>{l.t}</text>
                                ))}
                            </g>

                            {/* illustrations */}
                            <g pointerEvents="none" transform={`translate(0 ${SHIFT})`}>
                                <Sailboat x={100} y={690} /><Sailboat x={1650} y={700} />
                                <Whale x={290} y={930} k={0.9} /><Whale x={600} y={655} k={0.45} flip />
                                <Penguin x={1205} y={1170} /><Penguin x={1232} y={1174} /><Penguin x={1262} y={1168} />
                                <Compass x={105} y={1095} />
                                <g fill="none" stroke="#5e7894" strokeWidth="1.4" strokeLinecap="round">
                                    <path d="M1400,40 q6,-7 12,0 q6,-7 12,0" /><path d="M1440,22 q5,-6 10,0 q5,-6 10,0" />
                                </g>
                            </g>

                            <rect width={MAP_W} height={MAP_H} filter="url(#grain)" pointerEvents="none" />

                            {/* pins */}
                            {pins.map((p) => {
                                const { x, y } = toXY(p.lon, p.lat);
                                return (
                                    <g key={p.id} transform={`translate(${x} ${y}) scale(1.7)`} pointerEvents="none">
                                        <ellipse cx="0" cy="1" rx="9" ry="3" fill="#000" opacity="0.18" />
                                        <g className="pin-drop">
                                            <path d={PIN_PATH} fill={p.mine ? '#c7392f' : '#e48c8b'} stroke="#fff" strokeWidth="2" strokeOpacity="0.8" />
                                            <circle cx="0" cy="-23" r="4.5" fill="#fff" />
                                        </g>
                                    </g>
                                );
                            })}
                        </svg>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default WorldMapModal;
