import { Link } from "react-router-dom";
import { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import ProjectCover from "./ProjectCover";
import PeekCat from "./PeekCat";
import { projectPath, type Project } from "./projects";

// What the cursor pill says while hovering a card: ready-to-read case studies say "view",
// live projects say "live", and anything not finished says "coming soon".
type CursorKind = "view" | "live" | "soon";
const cursorKind = (p: Project): CursorKind =>
  p.status === "Coming soon" ? "soon" : p.status === "Live" ? "live" : "view";

const CURSOR_ICON: Record<CursorKind, JSX.Element> = {
  view: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  live: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  ),
  soon: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
      <path d="M8.5 8.5v.01M16 15.5v.01M12 12v.01M11 17v.01M7 14v.01" />
    </svg>
  ),
};
const CURSOR_LABEL: Record<CursorKind, string> = {
  view: "view",
  live: "live",
  soon: "coming soon",
};

type CardProps = {
  project: Project;
  index: number;
  catAnchor?: boolean;
  peek?: boolean;
  onHover: (p: Project | null) => void;
};

const Card = ({ project, index, catAnchor, peek, onHover }: CardProps) => (
  <Link
    to={projectPath(project)}
    className="group block cursor-none"
    onMouseEnter={() => onHover(project)}
    onMouseLeave={() => onHover(null)}
  >
    <motion.div
      className="flex flex-col gap-2"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        delay: (index % 2) * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="relative">
        {peek && <PeekCat className="right-6" />}
        <div
          data-cat-anchor={catAnchor ? "card" : undefined}
          className={`relative z-10 w-full rounded-xl overflow-hidden border ${project.borderColor} aspect-[16/10] bg-white/40`}
        >
          <ProjectCover
            image={project.image}
            video={project.video}
            youtube={project.youtube}
            alt={project.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1">
        <h3 className="font-display text-xl md:text-[22px] text-[#3d3b37] !leading-tight">
          {project.name}
        </h3>
        <p className="font-sans text-[11px] md:text-xs uppercase tracking-wide text-[#8a867f] text-right">
          {project.labels.join(" • ")}
        </p>
      </div>
    </motion.div>
  </Link>
);

// A dark pill that replaces the cursor over the cards. Desktop (fine pointer) only.
const CursorPill = ({
  project,
  x,
  y,
}: {
  project: Project | null;
  x: ReturnType<typeof useSpring>;
  y: ReturnType<typeof useSpring>;
}) => (
  <AnimatePresence>
    {project && (
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[120] hidden [@media(pointer:fine)]:block"
        style={{ x, y }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="-translate-x-1/2 -translate-y-1/2 flex items-center gap-2 rounded-full bg-[#3a3a3a]/95 text-white pl-3.5 pr-5 py-2 shadow-xl backdrop-blur-sm whitespace-nowrap"
        >
          {CURSOR_ICON[cursorKind(project)]}
          <span className="font-sans font-light text-base leading-none">
            {CURSOR_LABEL[cursorKind(project)]}
          </span>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

// Two staggered columns of large rounded cover cards, each with a serif title and a grey
// category line underneath. The right column sits lower than the left so the rows interleave.
// `stagger` (default) drops the right column 80px and puts the travelling cat's landing spot on its first card;
// the Work page turns it off so the rows line up, and the cat peeks over that first card instead.
// On phones it collapses to one column. Used by the home page "My Work" and the Work page.
const WorkGrid = ({
  items,
  className = "",
  stagger = true,
}: {
  items: Project[];
  className?: string;
  stagger?: boolean;
}) => {
  const [hovered, setHovered] = useState<Project | null>(null);
  const mx = useMotionValue(-200),
    my = useMotionValue(-200);
  const x = useSpring(mx, { stiffness: 500, damping: 40, mass: 0.4 });
  const y = useSpring(my, { stiffness: 500, damping: 40, mass: 0.4 });
  const left = items.filter((_, i) => i % 2 === 0);
  const right = items.filter((_, i) => i % 2 === 1);

  return (
    <div
      onMouseMove={(e) => {
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
      className={className}
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-8">
        <div className="flex flex-col gap-10 md:gap-14">
          {left.map((project, i) => (
            <Card
              key={project.id}
              project={project}
              index={i * 2}
              onHover={setHovered}
            />
          ))}
        </div>
        <div
          className={`flex flex-col gap-10 md:gap-14 mt-10 md:mt-0 ${stagger ? "md:pt-20" : ""}`}
        >
          {right.map((project, i) => (
            <Card
              key={project.id}
              project={project}
              index={i * 2 + 1}
              catAnchor={stagger && i === 0}
              peek={!stagger && i === 0}
              onHover={setHovered}
            />
          ))}
        </div>
      </div>
      <CursorPill project={hovered} x={x} y={y} />
    </div>
  );
};

export default WorkGrid;
