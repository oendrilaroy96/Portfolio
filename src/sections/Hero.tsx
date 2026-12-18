import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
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
import WorldMapModal from '../components/WorldMapModal';

// Soothing ocean waves, synthesised with the Web Audio API (no audio files):
// looping noise is shaped into slow swells — each "wave" rises, breaks into
// a brighter wash of foam, then drains away — with two layers on different
// periods so the pattern never sounds mechanical. Kept deliberately quiet.
type WaveSession = { ctx: AudioContext; autoStopTimer: number };

const AUTO_STOP_MS = 60 * 1000; // stop the sound automatically after one minute
const OCEAN_VOLUME = 0.12;      // master level — low, background-only

// Brown-ish noise buffer (a running, leaky sum of white noise): deep and soft,
// much closer to the body of surf than plain white noise.
const makeBrownNoise = (ctx: AudioContext, seconds: number) => {
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.5;
    }
    return buffer;
};

// All the sound start/stop/toggle logic lives in this one hook, isolated from
// the rest of Hero's rendering — a single ref holds the live session, so
// there's exactly one thing to check and exactly one thing to tear down.
const useLofiMusic = () => {
    const sessionRef = useRef<WaveSession | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const stop = () => {
        const session = sessionRef.current;
        sessionRef.current = null;
        setIsPlaying(false);
        if (!session) return;
        window.clearTimeout(session.autoStopTimer);
        // Fade out instead of cutting off.
        const { ctx } = session;
        const master = (ctx as AudioContext & { __master?: GainNode }).__master;
        if (master) {
            master.gain.cancelScheduledValues(ctx.currentTime);
            master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
            master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
            window.setTimeout(() => ctx.close().catch(() => { }), 900);
        } else {
            ctx.close().catch(() => { });
        }
    };

    const start = () => {
        if (sessionRef.current) return; // already running

        const ctx = new AudioContext();
        const master = ctx.createGain();
        master.gain.setValueAtTime(0, ctx.currentTime);
        master.gain.linearRampToValueAtTime(OCEAN_VOLUME, ctx.currentTime + 2); // gentle fade-in
        master.connect(ctx.destination);
        (ctx as AudioContext & { __master?: GainNode }).__master = master;

        const noise = makeBrownNoise(ctx, 8);

        // One wave layer: noise -> low-pass (opens as the wave builds) -> swell gain.
        // Two slow oscillators drive the volume and the brightness together.
        const waveLayer = (periodSeconds: number, level: number, baseCutoff: number, pan: number) => {
            const src = ctx.createBufferSource();
            src.buffer = noise;
            src.loop = true;
            src.playbackRate.value = 0.9 + Math.random() * 0.2;

            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = baseCutoff;
            filter.Q.value = 0.4;

            const swell = ctx.createGain();
            swell.gain.value = level * 0.55;

            const panner = ctx.createStereoPanner();
            panner.pan.value = pan;

            // Volume swell: sine at 1/period Hz around a resting level.
            const lfo = ctx.createOscillator();
            lfo.type = 'sine';
            lfo.frequency.value = 1 / periodSeconds;
            const lfoGain = ctx.createGain();
            lfoGain.gain.value = level * 0.45;
            lfo.connect(lfoGain).connect(swell.gain);

            // Brightness follows the swell, so crests sound foamier than troughs.
            const cutoffGain = ctx.createGain();
            cutoffGain.gain.value = baseCutoff * 0.6;
            lfo.connect(cutoffGain).connect(filter.frequency);

            src.connect(filter).connect(swell).connect(panner).connect(master);
            src.start();
            lfo.start();
        };

        waveLayer(9.5, 1.0, 650, -0.25);   // main slow surf
        waveLayer(13.0, 0.7, 500, 0.3);    // deeper, offset swell on the other side

        // Foam: a thin, airy hiss that only really appears on the crest of the main wave.
        const foamSrc = ctx.createBufferSource();
        foamSrc.buffer = noise;
        foamSrc.loop = true;
        const foamFilter = ctx.createBiquadFilter();
        foamFilter.type = 'bandpass';
        foamFilter.frequency.value = 2600;
        foamFilter.Q.value = 0.5;
        const foamGain = ctx.createGain();
        foamGain.gain.value = 0.03;
        const foamLfo = ctx.createOscillator();
        foamLfo.type = 'sine';
        foamLfo.frequency.value = 1 / 9.5;
        const foamLfoGain = ctx.createGain();
        foamLfoGain.gain.value = 0.028;
        foamLfo.connect(foamLfoGain).connect(foamGain.gain);
        foamSrc.connect(foamFilter).connect(foamGain).connect(master);
        foamSrc.start();
        foamLfo.start();

        const autoStopTimer = window.setTimeout(stop, AUTO_STOP_MS);
        sessionRef.current = { ctx, autoStopTimer };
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
        <div className="relative whitespace-nowrap rounded-full bg-white px-5 py-2 font-sans text-base text-[#3a3a3a] shadow-[0_6px_20px_rgba(0,0,0,0.12)]">
            Hi!
            {/* tail, pointing down toward the hand */}
            <span className="absolute left-1/2 top-full -mt-1.5 h-3 w-3 -translate-x-1/2 rotate-45 rounded-[2px] bg-white" />
        </div>
    </motion.div>
);

const Hero = () => {
    usePageMeta();
    const [mapOpen, setMapOpen] = useState(false);
    const { isPlaying, toggle: toggleMusic, stop: stopMusic } = useLofiMusic();
    return (
        <div className='min-h-[calc(100dvh-80px)] w-full relative overflow-x-hidden py-5 md:py-2 text-[#FAC1A8] px-6 xs:px-4 md:px-10 flex flex-col md:block'>
            <div className='relative z-30 flex flex-col items-center w-full md:justify-center shrink-0 text-center md:mt-5'>
                <div className='text-sm sm:text-base tracking-[0.25em] font-medium text-[#5F5A55]'>Hi! I'm Oendrila Roy</div>
                <motion.div
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mt-[14px] flex flex-col items-center text-center max-w-3xl"
                >
                    <h1 className="font-wilkysta !leading-tight text-4xl sm:text-5xl lg:text-6xl text-spring-sky">Design Engineer</h1>
                    <p className="mt-3 font-grotesk text-base sm:text-lg text-[#C87156] max-w-[28ch] sm:max-w-none">
                        Designing enterprise software that simplifies complexity.
                    </p>
                </motion.div>
            </div>
            {isPlaying && (
                <button
                    onClick={stopMusic}
                    className='absolute bottom-4 left-4 right-auto top-auto md:top-4 md:right-4 md:left-auto md:bottom-auto z-50 flex items-center gap-1.5 rounded-full bg-garden/90 px-3 py-1.5 text-xs md:gap-2 md:px-4 md:py-2 md:text-sm text-white shadow-md transition-colors hover:bg-garden'
                >
                    <span className='animate-pulse'>♪</span> Stop sound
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
                    Sits in normal flow right under the button. The scene box has ~18% empty
                    space at its top (7.3% of the container width), so the negative margin
                    pulls it up until the nearest artwork is ~36px below the button at any
                    screen size. */}
                <div
                    className='hidden md:block relative mx-auto mt-[calc(36px_-_7.3%)] w-[74%] aspect-[1477/810] z-20 [container-type:inline-size]'
                >
                    {/* The globe on the desk: hover for a hint, click to open the "mark your spot" map */}
                    <button
                        type="button"
                        onClick={() => setMapOpen(true)}
                        aria-label="Mark your spot on the world map"
                        className='group absolute left-[34.6%] top-[43.5%] z-[55] h-[10.5%] w-[5.6%] cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-coral'
                    >
                        {/* A copy of the desk drawing, cropped to the globe, that wobbles while the pointer is on it
                            (the globe is painted into the desk image, so it can't be moved on its own). The offsets
                            put this copy exactly on top of the real desk (cqw = % of the scene width): the desk is 36% wide at
                            left 7% / bottom 16% of the scene, the button sits at left 34.6% / bottom 46%, and the
                            scene is 54.84cqw tall. */}
                        <span aria-hidden='true' className='pointer-events-none absolute inset-0 overflow-hidden'>
                            <span className='globe-shake absolute inset-0 block'>
                                <img src={Desk} alt='' className='absolute max-w-none' style={{ width: '36cqw', left: '-27.6cqw', bottom: '-16.452cqw' }} />
                            </span>
                        </span>
                        <span className='pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-white px-3 py-0.5 font-sans text-xs text-[#3a3a3a] opacity-0 shadow-[0_6px_20px_rgba(0,0,0,0.12)] transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'>
                            Mark your spot
                            <span className='absolute left-1/2 top-full -mt-1 h-2 w-2 -translate-x-1/2 rotate-45 rounded-[2px] bg-white' />
                        </span>
                    </button>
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
                    <img src={ShelfCart} alt="Book cart" className='absolute left-[67%] bottom-[12%] w-[15%] object-contain z-[25]' />
                    <button
                        onClick={toggleMusic}
                        aria-label={isPlaying ? 'Stop the ocean waves' : 'Play soothing ocean waves'}
                        title={isPlaying ? 'Stop the ocean waves' : 'Play soothing ocean waves'}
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
                        aria-label={isPlaying ? 'Stop the ocean waves' : 'Play soothing ocean waves'}
                        title={isPlaying ? 'Stop the ocean waves' : 'Play soothing ocean waves'}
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
            <WorldMapModal open={mapOpen} onClose={() => setMapOpen(false)} />
        </div>
    )
}

export default Hero
