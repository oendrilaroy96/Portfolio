import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projects } from '../components/projects';

// Links a testimonial back to the case study it's actually about, matching
// the CSV's free-text "company" field against each project's client name
// (case-insensitive substring, so "Research Care" matches "Research Care Pty
// Ltd" either direction) rather than requiring an exact slug in the sheet.
const matchProject = (company: string) => {
    const needle = company.trim().toLowerCase();
    if (!needle) return null;
    return projects.find((p) => {
        const client = ('client' in p ? p.client : '') as string;
        if (!client) return false;
        const hay = client.toLowerCase();
        return hay.includes(needle) || needle.includes(hay);
    }) ?? null;
};

type CardPose = { x: number; scale: number; opacity: number; blur: number };

const cardVariants: Variants = {
    pose: ({ x, scale, opacity, blur }: CardPose) => ({
        x,
        scale,
        opacity,
        filter: `blur(${blur}px)`,
    }),
};

/**
 * HOW TO CONNECT YOUR GOOGLE FORM
 * --------------------------------
 * 1. Create a Google Form with these questions, in this order:
 *      - Name                              (Short answer)
 *      - Role                              (Short answer)   e.g. "Frontend Engineer"
 *      - Company                           (Short answer)   e.g. "PixelWorks"
 *      - Testimonial                       (Paragraph)
 *      - Phrase to highlight (optional)     (Short answer)   e.g. "outstanding"
 *      - Photo URL (optional)              (Short answer)   a public image link; leave blank for an initials avatar
 *      - Show this on my website?          (Multiple choice: Yes / No)
 * 2. In the Form's "Responses" tab, click the Sheets icon to create a linked spreadsheet.
 * 3. Open that Sheet -> File -> Share -> Publish to web -> pick the response sheet,
 *    format "Comma-separated values (.csv)" -> Publish -> copy the URL.
 * 4. Paste it below as TESTIMONIALS_CSV_URL.
 *
 * Until a URL is set (or before the fetch resolves), the section stays
 * hidden rather than showing placeholder content — see the empty initial
 * state below. New form responses can take Google a few minutes to show up
 * in the published CSV.
 *
 * Note: every row with Show/Visible = TRUE is displayed live on the site —
 * flip test/placeholder rows to FALSE (or delete them) in the sheet before
 * treating this as production-ready.
 */
const TESTIMONIALS_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRVg7EMkk3rekEeZ1tW7ODX45qocccPuRrj3lmT31bM9prRgECdA6TEH2KEhZB_Hax6Kobytz0l2LUt/pub?gid=1148955839&single=true&output=csv';

type Testimonial = {
    id: string;
    name: string;
    role: string;
    company: string;
    quote: string;
    highlight: string;
    photo: string;
};

const CARD_THEMES = [
    { bg: '#FDEBDD', accent: '#D66B4E' }, // peach / coral
    { bg: '#E9EEF8', accent: '#4D6BB5' }, // sky tint / spring-sky
    { bg: '#EAF0E4', accent: '#5C7A4C' }, // garden tint / garden
];

// Minimal RFC4180-ish CSV parser (handles quoted fields, embedded commas/quotes)
function parseCSV(text: string): string[][] {
    const rows: string[][] = [];
    let row: string[] = [];
    let field = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (inQuotes) {
            if (c === '"') {
                if (text[i + 1] === '"') { field += '"'; i++; } else { inQuotes = false; }
            } else field += c;
        } else if (c === '"') {
            inQuotes = true;
        } else if (c === ',') {
            row.push(field); field = '';
        } else if (c === '\n' || c === '\r') {
            if (c === '\r' && text[i + 1] === '\n') i++;
            row.push(field); field = '';
            rows.push(row); row = [];
        } else {
            field += c;
        }
    }
    if (field.length || row.length) { row.push(field); rows.push(row); }
    return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

// Picks the first (leftmost, in question order) column whose header matches
// one of the patterns. Uses an array of [header, value] pairs rather than a
// plain object — Google Sheets can have duplicate headers (e.g. two "Name"
// questions), and a plain object would silently let the later one overwrite
// the earlier one.
function pick(pairs: [string, string][], patterns: string[]): string {
    for (const p of patterns) {
        for (const [h, v] of pairs) {
            if (h.toLowerCase().includes(p) && v?.trim()) return v.trim();
        }
    }
    return '';
}

// Converts a Google Drive "share" link into a directly-viewable image URL.
// Share links (drive.google.com/open?id=... or /file/d/ID/view) render an
// HTML preview page, not raw image bytes, so they don't work as <img src>.
function toDirectImageUrl(url: string): string {
    const match = url.match(/[-\w]{25,}/); // Drive file IDs are long alphanumeric strings
    if (!match) return url;
    if (/drive\.google\.com/.test(url)) {
        return `https://drive.google.com/uc?export=view&id=${match[0]}`;
    }
    return url;
}

function csvToTestimonials(csvText: string): Testimonial[] {
    const rows = parseCSV(csvText);
    if (rows.length < 2) return [];
    const headers = rows[0].map((h) => h.trim());
    return rows.slice(1)
        .map((cells, i) => {
            const pairs: [string, string][] = headers.map((h, idx) => [h, cells[idx] ?? '']);
            const show = pick(pairs, ['show', 'display', 'publish', 'visible']);
            const approved = /^true$/i.test(show.trim());
            if (!approved) return null;
            const name = pick(pairs, ['name']);
            const quote = pick(pairs, ['testimonial', 'feedback', 'quote', 'review']);
            if (!name || !quote) return null;
            const photo = pick(pairs, ['photo', 'image', 'avatar']);
            return {
                id: `row-${i}`,
                name,
                role: pick(pairs, ['role', 'title']),
                company: pick(pairs, ['company', 'organisation', 'organization']),
                quote,
                highlight: pick(pairs, ['highlight']),
                photo: photo ? toDirectImageUrl(photo) : '',
            } as Testimonial;
        })
        .filter((t): t is Testimonial => t !== null);
}

function initials(name: string) {
    return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');
}

const Avatar = ({ testimonial, accent }: { testimonial: Testimonial; accent: string }) => {
    const [broken, setBroken] = useState(false);
    if (testimonial.photo && !broken) {
        return (
            <img
                src={testimonial.photo}
                alt={testimonial.name}
                onError={() => setBroken(true)}
                className="w-12 h-12 rounded-full object-cover"
            />
        );
    }
    return (
        <div
            className="w-12 h-12 rounded-full flex items-center justify-center font-grotesk font-bold text-white text-sm"
            style={{ background: accent }}
        >
            {initials(testimonial.name) || '?'}
        </div>
    );
};

const QuoteMark = ({ color }: { color: string }) => (
    <svg width="34" height="26" viewBox="0 0 34 26" fill="none">
        <path
            d="M0 26V16.6C0 11.3 1.3 7.1 3.9 4C6.6 0.9 10.4 -0.5 15.3 0.2V5.9C12.9 5.6 11 6.1 9.6 7.4C8.2 8.7 7.4 10.6 7.2 13H15.3V26H0ZM18.7 26V16.6C18.7 11.3 20 7.1 22.6 4C25.3 0.9 29.1 -0.5 34 0.2V5.9C31.6 5.6 29.7 6.1 28.3 7.4C26.9 8.7 26.1 10.6 25.9 13H34V26H18.7Z"
            fill={color}
        />
    </svg>
);

// Cuts the preview quote at the last complete sentence within the character
// budget, rather than the raw CSS line-clamp cutting mid-sentence wherever a
// visual line happens to end — the difference between "...still using it
// today." and the same text trailing off at "...today. She". Falls back to a
// whole-word ellipsis if the quote has no sentence break early enough to
// leave a reasonable preview.
function truncateAtSentence(text: string, maxChars: number): string {
    if (text.length <= maxChars) return text;
    const slice = text.slice(0, maxChars);
    const lastEnd = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('! '), slice.lastIndexOf('? '));
    if (lastEnd > maxChars * 0.4) return slice.slice(0, lastEnd + 1).trim();
    return slice.slice(0, slice.lastIndexOf(' ')).trim() + '…';
}

function renderQuote(quote: string, highlight: string) {
    if (!highlight) return quote;
    const idx = quote.toLowerCase().indexOf(highlight.toLowerCase());
    if (idx === -1) return quote;
    return (
        <>
            {quote.slice(0, idx)}
            <mark className="bg-tuft-bush-200 text-inherit rounded px-1">{quote.slice(idx, idx + highlight.length)}</mark>
            {quote.slice(idx + highlight.length)}
        </>
    );
}

const AUTOPLAY_MS = 3000;

const Testimonials = () => {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [current, setCurrent] = useState(0);
    const [isDesktop, setIsDesktop] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches
    );
    const [isPaused, setIsPaused] = useState(false);
    // Which card (by id) has its full quote open — click-driven rather than
    // hover, so it works on touch and doesn't fight with the "View project"
    // link sitting in the same card.
    const [expandedId, setExpandedId] = useState<string | null>(null);
    // Measured natural height of each card's full-quote back face, captured
    // at open time via its scrollHeight — quotes vary a lot in length, so a
    // fixed flipped-card height either wastes space or (worse) cuts text off
    // against the rounded corner. Capped later so one extreme-length quote
    // still scrolls instead of taking over the viewport.
    const [expandedHeights, setExpandedHeights] = useState<Record<string, number>>({});
    const backRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const timerRef = useRef<number | null>(null);

    const openFullQuote = (id: string) => {
        const el = backRefs.current[id];
        if (el) setExpandedHeights((prev) => ({ ...prev, [id]: el.scrollHeight }));
        setExpandedId(id);
    };

    useEffect(() => {
        const mq = window.matchMedia('(min-width: 768px)');
        const apply = () => setIsDesktop(mq.matches);
        apply();
        mq.addEventListener('change', apply);
        return () => mq.removeEventListener('change', apply);
    }, []);

    useEffect(() => {
        if (!TESTIMONIALS_CSV_URL) return;
        fetch(TESTIMONIALS_CSV_URL)
            .then((res) => res.text())
            .then((csv) => {
                // Populate with whatever's actually approved — including an empty
                // array if nothing is approved, which hides the section entirely
                // rather than passing off placeholder names as real feedback.
                setTestimonials(csvToTestimonials(csv));
            })
            .catch(() => {
                // Stay empty (section hidden) on any fetch/parse failure — no
                // placeholder content to fall back to.
            });
    }, []);

    const len = testimonials.length;

    const goTo = (next: number) => setCurrent(((next % len) + len) % len);
    const goNext = () => goTo(current + 1);
    const goPrev = () => goTo(current - 1);

    useEffect(() => {
        if (len <= 1 || isPaused) return;
        // No auto-advance for people who ask for reduced motion.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = window.setInterval(() => {
            setCurrent((c) => (c + 1) % len);
        }, AUTOPLAY_MS);
        return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
    }, [current, len, isPaused]);

    const relativeDiff = (idx: number) => {
        let diff = idx - current;
        if (diff > len / 2) diff -= len;
        if (diff < -len / 2) diff += len;
        return diff;
    };

    const stage = useMemo(() => testimonials.map((t, idx) => ({ t, idx, diff: relativeDiff(idx) })), [testimonials, current]); // eslint-disable-line react-hooks/exhaustive-deps

    // No approved testimonials — hide the whole section rather than show
    // placeholder samples as if they were real client feedback.
    if (len === 0) return null;

    return (
        <section id="testimonials" className="relative w-full px-6 xs:px-4 md:px-16 py-10 md:pt-20 md:pb-32 overflow-hidden">
            <h2 className="text-center font-wilkysta text-4xl xs:text-3xl md:text-[52px] text-spring-sky mb-12 md:mb-14">
                {len === 1 ? 'What My Client Says' : 'What Clients Say'}
            </h2>

            {/* Nav arrows */}
            {len > 1 && (
                <div className="absolute top-8 right-6 md:right-16 flex gap-3 z-40">
                    <button
                        onClick={goPrev}
                        aria-label="Previous testimonial"
                        className="w-10 h-10 rounded-full flex items-center justify-center bg-spring-sky text-white transition-transform hover:scale-105 active:scale-95"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                    </button>
                    <button
                        onClick={goNext}
                        aria-label="Next testimonial"
                        className="w-10 h-10 rounded-full flex items-center justify-center bg-spring-sky text-white transition-transform hover:scale-105 active:scale-95"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
                    </button>
                </div>
            )}

            <div
                className="relative mx-auto"
                style={{ height: isDesktop ? 460 : 420, maxWidth: 1100 }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocusCapture={() => setIsPaused(true)}
                onBlurCapture={() => setIsPaused(false)}
            >
                {stage.map(({ t, idx, diff }) => {
                    const theme = CARD_THEMES[idx % CARD_THEMES.length];
                    const linkedProject = matchProject(t.company);
                    const visibleRange = isDesktop ? 1 : 0;
                    const hidden = Math.abs(diff) > visibleRange;
                    const x = isDesktop ? diff * 340 : 0;
                    const scale = diff === 0 ? 1 : 0.88;
                    const opacity = hidden ? 0 : diff === 0 ? 1 : 0.5;
                    const blur = diff === 0 ? 0 : 3;

                    return (
                        <motion.div
                            key={t.id}
                            custom={{ x, scale, opacity, blur }}
                            variants={cardVariants}
                            initial="pose"
                            animate="pose"
                            className="absolute inset-0 mx-auto flex justify-center"
                            style={{ zIndex: diff === 0 ? 30 : 20 - Math.abs(diff), pointerEvents: diff === 0 ? 'auto' : 'none' }}
                            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                        >
                            {/* `perspective` on this outer box gives the rotation below its 3D
                                depth; the inner box is what actually rotates, front/back faces
                                are two full-size layers stacked on top of each other and each
                                hidden when turned away from the viewer (backfaceVisibility).
                                Height itself is also animated: the front stays a fixed card
                                size, but the back grows to whatever the full quote actually
                                needs (measured on open, capped so one very long quote scrolls
                                instead of taking over the page) rather than reusing the front's
                                height and clipping or leaving dead space. */}
                            <div
                                className="relative w-full max-w-md transition-[height] duration-500 ease-in-out"
                                style={{
                                    height: expandedId === t.id
                                        ? Math.min(expandedHeights[t.id] ?? (isDesktop ? 420 : 380), isDesktop ? 640 : 560)
                                        : (isDesktop ? 420 : 380),
                                    perspective: 1500,
                                }}
                            >
                                <div
                                    className="relative w-full h-full transition-transform duration-700 ease-in-out"
                                    style={{
                                        transformStyle: 'preserve-3d',
                                        transform: expandedId === t.id ? 'rotateY(180deg)' : 'rotateY(0deg)',
                                    }}
                                >
                                    {/* FRONT — quote preview, avatar, project link */}
                                    <div
                                        className="absolute inset-0 rounded-3xl p-4 md:p-8 shadow-lg flex flex-col justify-between overflow-hidden"
                                        style={{
                                            background: theme.bg,
                                            backfaceVisibility: 'hidden',
                                            WebkitBackfaceVisibility: 'hidden',
                                            pointerEvents: expandedId === t.id ? 'none' : 'auto',
                                        }}
                                    >
                                        <div className="relative min-h-0 overflow-hidden">
                                            <QuoteMark color={theme.accent} />
                                            <p
                                                className="mt-6 font-grotesk text-sm md:text-base leading-normal line-clamp-[8] md:line-clamp-[6]"
                                                style={{ color: '#2E2E2E' }}
                                            >
                                                “{renderQuote(truncateAtSentence(t.quote, 300), t.highlight)}”
                                            </p>
                                            {/* Kept out of the line-clamped paragraph above — inside
                                                it, this button's visibility depends on exactly which
                                                line the browser's line-clamp happens to cut off, which
                                                varies with quote length and can't be guessed reliably. */}
                                            {t.quote.length > 300 && (
                                                <button
                                                    onClick={() => openFullQuote(t.id)}
                                                    className="mt-1 font-grotesk text-sm font-semibold underline hover:no-underline"
                                                    style={{ color: theme.accent }}
                                                >
                                                    Read more
                                                </button>
                                            )}
                                        </div>
                                        <div className="mt-6">
                                            <div className="flex items-center gap-3">
                                                <div className="flex-shrink-0">
                                                    <Avatar testimonial={t} accent={theme.accent} />
                                                </div>
                                                <div>
                                                    <div className="font-grotesk font-bold text-sm md:text-base" style={{ color: theme.accent }}>{t.name}</div>
                                                    <div className="text-xs md:text-sm text-gray-600">
                                                        {[t.role, t.company].filter(Boolean).join(' · ')}
                                                    </div>
                                                </div>
                                            </div>

                                            {linkedProject && (
                                                <Link
                                                    to={`/projects/${linkedProject.slug}`}
                                                    className="mt-3 flex w-fit ml-auto items-center gap-1.5 font-grotesk text-xs md:text-sm font-medium transition-opacity hover:opacity-70"
                                                    style={{ color: theme.accent }}
                                                >
                                                    View Case Study <span aria-hidden>→</span>
                                                </Link>
                                            )}
                                        </div>
                                    </div>

                                    {/* BACK — full quote, pre-rotated 180° so it faces forward
                                        once the parent flips. overflow-y-auto is a safety net for
                                        quotes long enough to exceed the expanded-height cap above,
                                        not the primary sizing mechanism. */}
                                    <div
                                        ref={(el) => { backRefs.current[t.id] = el; }}
                                        className="absolute inset-0 rounded-3xl p-4 md:p-8 shadow-lg overflow-y-auto"
                                        style={{
                                            background: theme.bg,
                                            backfaceVisibility: 'hidden',
                                            WebkitBackfaceVisibility: 'hidden',
                                            transform: 'rotateY(180deg)',
                                            pointerEvents: expandedId === t.id ? 'auto' : 'none',
                                        }}
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <QuoteMark color={theme.accent} />
                                            <button
                                                onClick={() => setExpandedId(null)}
                                                aria-label="Close full quote"
                                                className="shrink-0 text-lg leading-none text-gray-400 transition-colors hover:text-gray-600"
                                            >
                                                ×
                                            </button>
                                        </div>
                                        <p className="mt-4 font-grotesk text-sm leading-relaxed" style={{ color: '#2E2E2E' }}>
                                            “{t.quote}”
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {len > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                    {testimonials.map((t, idx) => (
                        <button
                            key={t.id}
                            onClick={() => goTo(idx)}
                            aria-label={`Go to testimonial ${idx + 1}`}
                            className="w-2.5 h-2.5 rounded-full transition-colors"
                            style={{ background: idx === current ? '#4D6BB5' : '#4D6BB533' }}
                        />
                    ))}
                </div>
            )}
        </section>
    );
};

export default Testimonials;
