import { useEffect, useRef, useState } from 'react';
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


const QuoteMark = () => (
    <svg width="46" height="36" viewBox="0 0 34 26" fill="none" aria-hidden="true">
        <path
            d="M0 26V16.6C0 11.3 1.3 7.1 3.9 4C6.6 0.9 10.4 -0.5 15.3 0.2V5.9C12.9 5.6 11 6.1 9.6 7.4C8.2 8.7 7.4 10.6 7.2 13H15.3V26H0ZM18.7 26V16.6C18.7 11.3 20 7.1 22.6 4C25.3 0.9 29.1 -0.5 34 0.2V5.9C31.6 5.6 29.7 6.1 28.3 7.4C26.9 8.7 26.1 10.6 25.9 13H34V26H18.7Z"
            fill="#F26B1D"
        />
    </svg>
);

const Arrow = ({ dir }: { dir: 'prev' | 'next' }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === 'prev' ? 'M19 12H5M11 6l-6 6 6 6' : 'M5 12h14M13 6l6 6-6 6'} />
    </svg>
);

const AUTOPLAY_MS = 9000;

// Short quotes get the big headline treatment; long ones step down so the section stays a sensible height.
const quoteSize = (q: string) =>
    q.length <= 260 ? 'text-xl md:text-[32px]' : q.length <= 480 ? 'text-lg md:text-[26px]' : 'text-base md:text-[21px] md:leading-[1.55]';

// One big centred quote at a time: orange quote mark, the words, a short rule, who said it,
// then arrows and pill dots. Slides share one grid cell, so the box is as tall as the longest
// quote and nothing jumps while they cross-fade.
const Testimonials = () => {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [current, setCurrent] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const timerRef = useRef<number | null>(null);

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

    useEffect(() => {
        if (len <= 1 || isPaused) return;
        // No auto-advance for people who ask for reduced motion.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        timerRef.current = window.setInterval(() => setCurrent((c) => (c + 1) % len), AUTOPLAY_MS);
        return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
    }, [current, len, isPaused]);

    // No approved testimonials — hide the whole section rather than show
    // placeholder samples as if they were real client feedback.
    if (len === 0) return null;

    return (
        <section id="testimonials" className="relative w-full px-6 xs:px-4 md:px-16 py-10 md:pt-20 md:pb-32 overflow-hidden">
            <h2 className="text-center font-wilkysta text-4xl xs:text-3xl md:text-[40px] text-spring-sky mb-12 md:mb-14">
                {len === 1 ? 'What My Client Says' : 'What Clients Say'}
            </h2>

            <div
                className="mx-auto max-w-4xl flex flex-col items-center text-center"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocusCapture={() => setIsPaused(true)}
                onBlurCapture={() => setIsPaused(false)}
            >
                <QuoteMark />

                <div className="grid w-full mt-8 md:mt-10" aria-live="polite">
                    {testimonials.map((t, idx) => {
                        const linkedProject = matchProject(t.company);
                        const active = idx === current;
                        return (
                            <figure
                                key={t.id}
                                aria-hidden={!active}
                                className={`col-start-1 row-start-1 flex flex-col items-center transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                            >
                                <blockquote className={`font-sans font-medium text-[#1b2038] leading-[1.45] tracking-[-0.01em] text-balance ${quoteSize(t.quote)}`}>
                                    {t.quote}
                                </blockquote>
                                <span className="mt-10 md:mt-12 block h-[3px] w-20 md:w-[72px] rounded-full bg-[#5b3df5]" aria-hidden="true" />
                                <figcaption className="mt-8 md:mt-9 font-sans text-sm md:text-[15px] text-[#4b4f63]">
                                    <span className="font-semibold text-[#1b2038]">{t.name}</span>
                                    {(t.role || t.company) && (
                                        <>
                                            <span className="mx-3 text-[#b9bdd6]" aria-hidden="true">•</span>
                                            {[t.role, t.company].filter(Boolean).join(', ')}
                                        </>
                                    )}
                                </figcaption>
                                {linkedProject && (
                                    <Link
                                        to={`/work/${linkedProject.slug}`}
                                        tabIndex={active ? 0 : -1}
                                        className="mt-3 font-sans text-sm font-medium text-[#5b3df5] transition-opacity hover:opacity-70"
                                    >
                                        View case study <span aria-hidden>→</span>
                                    </Link>
                                )}
                            </figure>
                        );
                    })}
                </div>

                {len > 1 && (
                    <div className="mt-10 md:mt-12 flex items-center gap-5">
                        <button
                            onClick={() => goTo(current - 1)}
                            aria-label="Previous testimonial"
                            className="grid h-11 w-11 place-items-center rounded-full border border-[#d9d9e6] bg-white/60 text-[#5b3df5] transition-colors hover:bg-white"
                        >
                            <Arrow dir="prev" />
                        </button>
                        <div className="flex items-center gap-2">
                            {testimonials.map((t, idx) => (
                                <button
                                    key={t.id}
                                    onClick={() => goTo(idx)}
                                    aria-label={`Go to testimonial ${idx + 1}`}
                                    aria-current={idx === current}
                                    className={`h-2.5 rounded-full transition-all duration-300 ${idx === current ? 'w-12 bg-[#5b3df5]' : 'w-2.5 bg-[#c2c5e3]'}`}
                                />
                            ))}
                        </div>
                        <button
                            onClick={() => goTo(current + 1)}
                            aria-label="Next testimonial"
                            className="grid h-11 w-11 place-items-center rounded-full border border-[#d9d9e6] bg-white/60 text-[#5b3df5] transition-colors hover:bg-white"
                        >
                            <Arrow dir="next" />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Testimonials;
