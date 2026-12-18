import { useEffect, useRef, useState } from "react";
import laptopBg from "../assets/Projects/Superatom/Laptop-bg.webp";
import laptopFrame from "../assets/Projects/Superatom/Laptop-frame.png";

interface Props {
  image: string;
  video?: string;
  /** YouTube video id: played muted and looping inside a laptop mock-up. */
  youtube?: string;
  alt: string;
  className?: string;
}

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// A project's cover: a looping, silent video (a file, or a YouTube video shown inside a laptop)
// when one exists, otherwise the still image. Videos only load and play while on screen, and
// visitors who ask for reduced motion get the still image.
export default function ProjectCover({
  image,
  video,
  youtube,
  alt,
  className,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [still] = useState(() => !(video || youtube) || reducedMotion());
  const [near, setNear] = useState(false);
  const [shown, setShown] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  // The poster stays on top until YouTube is really playing and its title bar has faded.
  useEffect(() => {
    if (!near || !youtube) return;
    let timer: number | undefined;
    const onMsg = (e: MessageEvent) => {
      if (
        e.source !== frame.current?.contentWindow ||
        typeof e.data !== "string"
      )
        return;
      try {
        const d = JSON.parse(e.data) as {
          event?: string;
          info?: number | { playerState?: number };
        };
        const state =
          d.event === "onStateChange"
            ? d.info
            : typeof d.info === "object"
              ? d.info?.playerState
              : undefined;
        if (state === 1 && timer === undefined)
          timer = window.setTimeout(() => setShown(true), 3800);
      } catch {
        /* not a player message */
      }
    };
    window.addEventListener("message", onMsg);
    return () => {
      window.removeEventListener("message", onMsg);
      window.clearTimeout(timer);
    };
  }, [near, youtube]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void el.play().catch(() => undefined);
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [still]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setNear(e.isIntersecting);
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [still]);

  if (still) return <img src={image} alt={alt} className={className} />;

  if (youtube) {
    // Laptop art is 1200x900; the screen is the 16:9 880x495 hole at (160, 191).
    const src = `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&mute=1&controls=0&loop=1&playlist=${youtube}&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&enablejsapi=1`;
    return (
      <div
        ref={box}
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden ${className ?? ""}`}
      >
        {/* The laptop art is 4:3; keep it that wide and centred so a shorter box trims only the empty top and bottom. */}
        <div
          className="absolute left-0 top-1/2 w-full -translate-y-1/2"
          style={{ aspectRatio: "4 / 3" }}
        >
          <img
            src={laptopBg}
            alt=""
            className="absolute inset-0 h-full w-full"
          />
          <div
            className="absolute overflow-hidden bg-black"
            style={{
              left: "13.333%",
              top: "21.222%",
              width: "73.333%",
              height: "55%",
            }}
          >
            {near && (
              <iframe
                title={alt}
                src={src}
                tabIndex={-1}
                allow="autoplay; encrypted-media"
                ref={frame}
                onLoad={(e) => {
                  const w = e.currentTarget.contentWindow;
                  w?.postMessage(
                    JSON.stringify({ event: "listening", id: 1 }),
                    "*",
                  );
                  w?.postMessage(
                    JSON.stringify({
                      event: "command",
                      func: "playVideo",
                      args: [],
                    }),
                    "*",
                  );
                }}
                className="pointer-events-none absolute border-0"
                // The screen is 16:9 like the video, so it fills it edge to edge, uncropped.
                style={{ left: 0, top: 0, width: "100%", height: "100%" }}
              />
            )}
            <img
              src={`https://i.ytimg.com/vi/${youtube}/mqdefault.jpg`}
              alt=""
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${shown ? "opacity-0" : "opacity-100"}`}
            />
          </div>
          <img
            src={laptopFrame}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
        </div>
      </div>
    );
  }

  return (
    <video
      ref={ref}
      src={video}
      poster={image}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
      className={className}
    />
  );
}
