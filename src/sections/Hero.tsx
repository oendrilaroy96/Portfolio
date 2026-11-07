import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import Button from '../components/design-system/Button';
import CharBody from '../assets/HeroSection/char-body-wave.svg'
import CharChair from '../assets/HeroSection/char-chair.svg'
import Desk from '../assets/HeroSection/Desk.svg'
import ShelfLeft from '../assets/HeroSection/Shelf-Left.svg'
import ShelfCart from '../assets/HeroSection/Shelf-Cart.svg'
import ShelfTall from '../assets/HeroSection/Shelf-Tall.svg'
import PlantMonstera from '../assets/HeroSection/Plant-Monstera.svg'
import FloorPlant from '../components/FloorPlant'
import PlantFloorLeft from '../assets/HeroSection/plant.svg'
import CartSpeaker from '../assets/HeroSection/shelfCart-speaker.webp'
import usePageMeta from '../components/usePageMeta';

// Lo-fi chill "playlist" — a handful of laid-back jazz progressions, synthesised
// with the Web Audio API (no audio files needed). Each track loops through its
// four bars, then hands off to a randomly-picked different track, so it never
// repeats the same loop twice in a row — a shuffled radio station, not one gif.
const TRACKS = [
    [
        [146.83, 174.61, 220.00, 261.63], // Dm7
        [98.00, 246.94, 293.66, 349.23],  // G7
        [130.81, 164.81, 196.00, 246.94], // Cmaj7
        [110.00, 130.81, 164.81, 196.00], // Am7
    ],
    [
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [164.81, 196.00, 246.94, 293.66], // Em7
        [146.83, 174.61, 220.00, 261.63], // Dm7
        [98.00, 246.94, 293.66, 349.23],  // G7
    ],
    [
        [130.81, 164.81, 196.00, 246.94], // Cmaj7
        [110.00, 130.81, 164.81, 196.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [98.00, 246.94, 293.66, 349.23],  // G7
    ],
    [
        [110.00, 130.81, 164.81, 196.00], // Am7
        [146.83, 174.61, 220.00, 261.63], // Dm7
        [98.00, 246.94, 293.66, 349.23],  // G7
        [130.81, 164.81, 196.00, 246.94], // Cmaj7
    ],
];
const BAR_SECONDS = 3.4; // one chord per bar, laid-back tempo

type LofiSession = { ctx: AudioContext; timer: number; autoStopTimer: number };

const AUTO_STOP_MS = 60 * 1000; // stop the music automatically after one minute

// All the music start/stop/toggle logic lives in this one hook, isolated from
// the rest of Hero's rendering — a single ref holds the live session, so
// there's exactly one thing to check and exactly one thing to tear down.
const useLofiMusic = () => {
    const sessionRef = useRef<LofiSession | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const stop = () => {
        const session = sessionRef.current;
        sessionRef.current = null;
        setIsPlaying(false);
        if (!session) return;
        window.clearInterval(session.timer);
        window.clearTimeout(session.autoStopTimer);
        session.ctx.close().catch(() => { });
    };

    const start = () => {
        if (sessionRef.current) return; // already running

        const ctx = new AudioContext();
        const master = ctx.createGain();
        master.gain.value = 0.5;
        const softener = ctx.createBiquadFilter();
        softener.type = 'lowpass';
        softener.frequency.value = 1200;
        softener.Q.value = 0.7;
        master.connect(softener).connect(ctx.destination);

        // Slow LFO wobbling the filter cutoff — gentle "tape warble" warmth.
        const wobble = ctx.createOscillator();
        wobble.type = 'sine';
        wobble.frequency.value = 0.15;
        const wobbleGain = ctx.createGain();
        wobbleGain.gain.value = 300;
        wobble.connect(wobbleGain).connect(softener.frequency);
        wobble.start();

        // Dusty vinyl-hiss bed — filtered white noise, very low in the mix.
        const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const noiseData = noiseBuffer.getChannelData(0);
        for (let i = 0; i < noiseData.length; i++) noiseData[i] = Math.random() * 2 - 1;
        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuffer;
        noise.loop = true;
        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = 'bandpass';
        noiseFilter.frequency.value = 3500;
        noiseFilter.Q.value = 0.6;
        const noiseGain = ctx.createGain();
        noiseGain.gain.value = 0.015;
        noise.connect(noiseFilter).connect(noiseGain).connect(master);
        noise.start();

        // A single plucked note: quick attack, warm sine+triangle blend, natural decay.
        const pluck = (freq: number, start: number, peak: number, decay: number) => {
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, start);
            gain.gain.linearRampToValueAtTime(peak, start + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + decay);
            gain.connect(master);

            const sine = ctx.createOscillator();
            sine.type = 'sine';
            sine.frequency.value = freq;
            sine.connect(gain);
            sine.start(start);
            sine.stop(start + decay + 0.1);

            const triangle = ctx.createOscillator();
            triangle.type = 'triangle';
            triangle.frequency.value = freq;
            const triGain = ctx.createGain();
            triGain.gain.value = 0.35;
            triangle.connect(triGain).connect(gain);
            triangle.start(start);
            triangle.stop(start + decay + 0.1);
        };

        // Picks a random track, never the one currently playing — a shuffle,
        // not a coin flip that can repeat the same track back to back.
        const pickTrack = (excludeIndex: number) => {
            if (TRACKS.length === 1) return 0;
            let idx = excludeIndex;
            while (idx === excludeIndex) idx = Math.floor(Math.random() * TRACKS.length);
            return idx;
        };

        let trackIndex = pickTrack(-1);
        let barInTrack = 0;
        const playBar = () => {
            const chords = TRACKS[trackIndex];
            const chord = chords[barInTrack % chords.length];
            const barStart = ctx.currentTime + 0.05;

            // Beat 1 — full chord pluck + a bass note an octave below the root.
            pluck(chord[0] / 2, barStart, 0.09, 2.8);
            chord.forEach((freq) => pluck(freq, barStart, 0.07, 2.4));

            // Swung "and" of beat 2 — a softer pluck of the upper chord tones.
            const swingAt = barStart + BAR_SECONDS * 0.55;
            chord.slice(-2).forEach((freq) => pluck(freq, swingAt, 0.035, 1.2));

            barInTrack++;
            if (barInTrack >= chords.length) {
                barInTrack = 0;
                trackIndex = pickTrack(trackIndex); // shuffle to a different track for the next loop
            }
        };

        playBar();
        const timer = window.setInterval(playBar, BAR_SECONDS * 1000);
        const autoStopTimer = window.setTimeout(stop, AUTO_STOP_MS);
        sessionRef.current = { ctx, timer, autoStopTimer };
        setIsPlaying(true);
    };

    const toggle = () => {
        if (sessionRef.current) stop();
        else start();
    };

    // Try to start the music as soon as the page loads — desktop/tablet only.
    // Browsers block audio autoplay until the user has interacted with the
    // page at all, so if that's blocked, fall back to starting on the very
    // first click/tap/key anywhere.
    useEffect(() => {
        const isMobile = window.matchMedia('(max-width: 767px)').matches;
        if (!isMobile) start();

        const resumeIfSuspended = () => {
            const session = sessionRef.current;
            if (session && session.ctx.state === 'suspended') session.ctx.resume();
        };
        window.addEventListener('pointerdown', resumeIfSuspended, { once: true });
        window.addEventListener('keydown', resumeIfSuspended, { once: true });
        window.addEventListener('touchstart', resumeIfSuspended, { once: true });

        return () => {
            window.removeEventListener('pointerdown', resumeIfSuspended);
            window.removeEventListener('keydown', resumeIfSuspended);
            window.removeEventListener('touchstart', resumeIfSuspended);
            stop();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return { isPlaying, toggle, stop };
};

// A few notes drifting up from the speaker while the music plays.
const FloatingNotes = ({ className = '' }: { className?: string }) => (
    <div className={`pointer-events-none absolute inset-x-0 flex justify-center ${className}`}>
        {['♪', '♫', '♪'].map((note, i) => (
            <motion.span
                key={i}
                className="absolute text-garden select-none"
                style={{ fontSize: 12 + i * 2 }}
                initial={{ opacity: 0, y: 0, x: (i - 1) * 6 }}
                animate={{ opacity: [0, 1, 0], y: -32 - i * 6, x: (i - 1) * 16 }}
                transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.6, ease: 'easeOut' }}
            >
                {note}
            </motion.span>
        ))}
    </div>
);

// Live replacement for the tiny illustrated alarm clock on the shelf — same
// grey frame + dark screen + blue LCD digits, but showing the real time,
// updated every second. Positioned to sit exactly over the original artwork's
// clock (measured directly from the shelf illustration's pixels: the screen
// spans roughly x 203-227, y 51-73 of the 476x251 source image).
const LiveClock = () => {
    const [now, setNow] = useState(new Date());
    useEffect(() => {
        const id = window.setInterval(() => setNow(new Date()), 1000);
        return () => window.clearInterval(id);
    }, []);

    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');

    return (
        <div
            className="absolute bg-[#5B737B] rounded-[15%] flex items-center justify-center"
            style={{ left: '41.8%', top: '18.2%', width: '7%', height: '12.6%', containerType: 'inline-size' } as React.CSSProperties}
        >
            <div className="w-[86%] h-[80%] rounded-[10%] bg-[#050300] flex flex-col items-center justify-center leading-none overflow-hidden">
                <span
                    className="font-mono font-bold text-[#2E9BFF]"
                    style={{ fontSize: '34cqw', textShadow: '0 0 2px #2E9BFF' } as React.CSSProperties}
                >
                    {hh}
                </span>
                <span
                    className="font-mono font-bold text-[#2E9BFF]"
                    style={{ fontSize: '17cqw', textShadow: '0 0 1.5px #2E9BFF' } as React.CSSProperties}
                >
                    {mm}:{ss}
                </span>
            </div>
        </div>
    );
};

// Pops up near her raised hand right as the wave gesture plays (the wave SVG
// animation starts at 0.4s and runs 1.6s), then fades back out on its own.
const SpeechBubble = () => (
    <motion.div
        className="absolute z-50 pointer-events-none select-none"
        style={{ right: '-14%', top: '0%' }}
        initial={{ opacity: 0, scale: 0.4, y: 8 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1.12, 1, 1], y: [8, -2, 0, 0] }}
        transition={{ duration: 3.8, delay: 0.55, times: [0, 0.22, 0.4, 1], ease: 'easeOut' }}
    >
        <div className="relative bg-[#FAF6EF] border-2 border-coral rounded-2xl px-4 py-1.5 shadow-lg whitespace-nowrap">
            <span className=" text-spring-sky text-xl leading-none">Hi!</span>
            {/* tail, pointing down toward the hand */}
            <div className="absolute -bottom-[7px] left-6 w-3.5 h-3.5 bg-[#FAF6EF] border-b-2 border-r-2 border-coral rotate-45" />
        </div>
    </motion.div>
);

// Second line of the hero headline — types out each phrase, holds it, then
// deletes and moves to the next, looping forever. Driven entirely by gsap
// (imperative, outside React state) — one timeline per phrase (type in, hold,
// delete, gap), repeated forever. Each type/delete step tweens a plain numeric
// proxy rather than gsap's own TextPlugin: TextPlugin's `text` tween reveals
// left-to-right but *also* trims a shrinking target left-to-right (it aligns
// old/new text by index from the start), so "deleting" chops characters off
// the front instead of backspacing from the end. Driving textContent off a
// tweened length via onUpdate gives an ordinary left-to-right type and a
// right-to-left backspace, in both directions.
const TYPEWRITER_PHRASES = [
    'websites & digital products',
    'Shopify stores',
    'brands & design systems',
    'web apps & dashboards',
];
const TYPE_SECONDS_PER_CHAR = 0.055;
const DELETE_SECONDS_PER_CHAR = 0.03;
const HOLD_SECONDS = 1.8;
const GAP_SECONDS = 0.4;

const useTypewriter = (ref: React.RefObject<HTMLElement>, phrases: string[]) => {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        // Reduced motion: show the first phrase, no typing animation.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            el.textContent = phrases[0];
            return;
        }

        // Runs through the phrases once, then stops on the first one, so the
        // heading doesn't keep moving indefinitely (WCAG 2.2.2).
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => {
                    const first = phrases[0];
                    const proxy = { len: 0 };
                    gsap.to(proxy, { len: first.length, duration: first.length * TYPE_SECONDS_PER_CHAR, ease: 'none', delay: GAP_SECONDS, onUpdate: () => { el.textContent = first.slice(0, Math.round(proxy.len)); } });
                },
            });
            phrases.forEach((phrase) => {
                const proxy = { len: 0 };
                const setText = () => { el.textContent = phrase.slice(0, Math.round(proxy.len)); };
                // The hold/gap pauses are expressed as the *position* of the next
                // tween ("+=seconds" after the previous one ends) rather than as
                // their own empty-object tweens — an object with no animatable
                // properties never reports progress, so a tween on `{}` never
                // actually completes and stalls the whole timeline right there.
                tl.to(proxy, { len: phrase.length, duration: phrase.length * TYPE_SECONDS_PER_CHAR, ease: 'none', onUpdate: setText }, `+=${GAP_SECONDS}`)
                    .to(proxy, { len: 0, duration: phrase.length * DELETE_SECONDS_PER_CHAR, ease: 'none', onUpdate: setText }, `+=${HOLD_SECONDS}`);
            });
        });

        return () => ctx.revert();
    }, [ref, phrases]);
};

const Hero = () => {
    usePageMeta();
    const { isPlaying, toggle: toggleMusic, stop: stopMusic } = useLofiMusic();
    const typedRef = useRef<HTMLSpanElement>(null);
    useTypewriter(typedRef, TYPEWRITER_PHRASES);

    const scrollToProjects = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div className='min-h-[calc(100dvh-80px)] w-full relative overflow-x-hidden py-5 md:py-2 text-[#FAC1A8] px-6 xs:px-4 md:px-10 flex flex-col md:block'>
            <div className='relative z-30 flex flex-col items-center w-full md:justify-center shrink-0 text-center md:mt-5'>
                <div className='text-sm sm:text-base tracking-[0.25em] font-medium text-[#5F5A55]'>Hi, I'm Oendrila</div>
                <motion.div
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mt-[14px] font-wilkysta !leading-tight text-xl xs:text-lg sm:text-4xl md:text-5xl lg:text-6xl text-spring-sky text-center max-w-3xl"
                >
                    <h1>I design and build</h1>
                    {/* Sized down (and pinned to one line) separately from the line above —
                        at the line-1 size, the longest phrase ("that scale with the business")
                        wraps to two lines on narrow phones, which reads as a layout glitch
                        during the typing animation. */}
                    <div className="mt-0.5 min-h-[1.2em] text-xl xs:text-lg sm:text-4xl md:text-5xl lg:text-6xl text-[#C87156] whitespace-nowrap">
                        <span className="sr-only">websites, Shopify stores, brands and web apps</span>
                        <span ref={typedRef} aria-hidden="true" />
                        <span className="typewriter-cursor" aria-hidden="true" />
                    </div>
                </motion.div>
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="mt-6"
                >
                    <Button variant="primary" size="sm" onClick={scrollToProjects}>
                        View selected work ↓
                    </Button>
                </motion.div>
            </div>
            {isPlaying && (
                <button
                    onClick={stopMusic}
                    className='absolute bottom-4 left-4 right-auto top-auto md:top-4 md:right-4 md:left-auto md:bottom-auto z-50 flex items-center gap-1.5 rounded-full bg-garden/90 px-3 py-1.5 text-xs md:gap-2 md:px-4 md:py-2 md:text-sm text-white shadow-md transition-colors hover:bg-garden'
                >
                    <span className='animate-pulse'>♪</span> Stop music
                </button>
            )}
            {/* Sizing-only on mobile (real flex height even though children are absolutely
                positioned) — deliberately NOT `relative`, so the desktop scene below keeps
                positioning against the hero root exactly as before. */}
            {/* min-h guarantees enough room for the mobile scene's tallest
                absolutely-positioned piece (the character, bottom edge ~544px
                down) — without it, a short viewport could compute this flex
                item smaller than the illustration actually needs, and since
                absolutely-positioned children don't contribute to their
                parent's height, the excess would silently bleed into
                whatever section follows Hero instead of the Hero root
                growing (now min-h itself, not a fixed height) to fit it. */}
            <div className='flex-1 min-h-[580px] md:min-h-0 md:h-auto'>
                {/* Illustration scene (desktop / tablet) — fixed aspect so pieces scale together.
                    Positions against the hero ROOT, not this flex sibling (the root drops
                    back to `display:block` on desktop, so flex sizing here is a no-op) —
                    width capped below 100% to leave headroom for the taller text block above. */}
                <div className='hidden md:block absolute bottom-0 left-1/2 -translate-x-1/2 w-[74%] aspect-[1477/810] z-20'>
                    {/* Left side: wall shelves + pin board, floor plant, desk with chair and cat */}
                    <div className='absolute left-[6%] top-[18%] w-[30%]'>
                        <img src={ShelfLeft} alt="Wall shelves and pin board" className='w-full block object-contain' />
                        <LiveClock />
                    </div>
                    <img src={PlantFloorLeft} alt="Snake plant" className='absolute left-[2.5%] bottom-[14%] h-[32%] object-contain' />
                    <img src={Desk} alt="Desk" className='absolute left-[7%] bottom-[16%] w-[36%] object-contain' />
                    <img src={CharChair} alt="Desk chair" className='absolute left-[33%] bottom-[15%] h-[32%] object-contain' />
                    <div data-cat-anchor="chair" aria-hidden="true" className='absolute left-[34.5%] bottom-[28.2%] h-[14.5%] aspect-[23/30.5]' />
                    {/* Me */}
                    <div className='absolute left-[44%] bottom-[7%] h-[65%] z-40'>
                        <img src={CharBody} alt="Me" className='h-full w-auto block object-contain' />
                        <SpeechBubble />
                    </div>
                    {/* Right side: monstera (in front), book cart, tall shelf, floor plant */}
                    <img src={ShelfCart} alt="Book cart" className='absolute left-[67%] bottom-[12%] w-[15%] object-contain' />
                    <button
                        onClick={toggleMusic}
                        aria-label={isPlaying ? 'Stop the music' : 'Play some soothing music'}
                        title={isPlaying ? 'Stop the music' : 'Play some soothing music'}
                        className='absolute left-[70%] bottom-[34%] w-[6%] z-[30] cursor-pointer transition-transform hover:scale-105'
                    >
                        <img src={CartSpeaker} alt="Speaker on the book cart" className='w-full object-contain' />
                        {isPlaying && <FloatingNotes className="-top-2" />}
                    </button>
                    <img src={PlantMonstera} alt="Monstera plant" className='absolute left-[57%] bottom-[13%] w-[14%] object-contain z-30' />
                    <img src={ShelfTall} alt="Tall bookshelf" className='absolute left-[81%] bottom-[11%] h-[70%] object-contain' />
                    <FloorPlant className='absolute left-[92%] bottom-[10%] h-[31%] w-auto cursor-pointer' />
                </div>
                {/* Mobile: own positioning context sized to exactly fill the flex-1 space
                    below the headline — no dead gap above, no cropping below. Simplified
                    from the desktop scene (no tall shelf/book cart) but with the chair, cat,
                    monstera, and speaker all grounded in front of the desk, matching the
                    desktop cast of characters. The character stands IN FRONT of the desk too
                    (drawn last, no occlusion) — the opposite of the earlier "behind the desk"
                    treatment, per direct request. */}
                <div className='md:hidden relative h-full w-full'>
                    <div className='absolute left-0 top-4 w-full'>
                        <img src={ShelfLeft} alt="Wall shelves and pin board" className='w-full block object-contain' />
                        <LiveClock />
                    </div>
                    <img src={Desk} alt="Desk" className='absolute left-1/2 -translate-x-1/2 top-60 w-full object-contain' />
                    {/* Everything below sits in front of the desk (drawn after it, no
                        z-index needed — plain DOM order), grounded at bottom-0 so it all
                        shares one floor line with the desk's own legs. */}
                    <img src={PlantFloorLeft} alt="Snake plant" className='absolute -right-8 top-72 h-48 object-contain' />
                    <img src={PlantMonstera} alt="Monstera plant" className='absolute -left-16 top-60 h-56 object-contain' />
                    <img src={CharChair} alt="Desk chair" className='absolute right-[15%] top-72 h-40 object-contain' />
                    <div data-cat-anchor="chair" aria-hidden="true" className='absolute left-[calc(60%+6px)] top-[298px] h-24 aspect-[23/30.5]' />
                    {/* <button
                        onClick={toggleMusic}
                        aria-label={isPlaying ? 'Stop the music' : 'Play some soothing music'}
                        title={isPlaying ? 'Stop the music' : 'Play some soothing music'}
                        className='absolute right-[20%] bottom-[42%] w-[18%] z-[45] cursor-pointer transition-transform active:scale-95'
                    >
                        <img src={CartSpeaker} alt="Speaker — tap to play music" className='w-full object-contain' />
                        {isPlaying && <FloatingNotes className="-top-3" />}
                    </button> */}
                    {/* Character stands in front of the desk — drawn last, feet at the true
                        floor line (bottom-0, same baseline as the desk's own legs) rather
                        than the tabletop height, so she doesn't read as standing on it. */}
                    <div className='absolute left-[10%] top-40 h-96 z-50'>
                        <img src={CharBody} alt="Me" className='h-full w-auto block object-contain' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero
