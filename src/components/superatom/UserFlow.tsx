// Visitor flow through superatom.ai, taken from the site's own routes and menu.

const Node = ({ title, note, strong = false }: { title: string; note?: string; strong?: boolean }) => (
    <div className={`rounded-xl px-4 py-3 ${strong ? 'bg-[#533AFD]' : 'border border-[#0D1738]/15 bg-[#FFFDF9]'}`}>
        <p className={`font-manrope text-sm font-semibold ${strong ? 'text-white' : 'text-[#0D1738]'}`}>{title}</p>
        {note && <p className={`font-manrope text-xs leading-snug ${strong ? 'text-white/85' : 'text-[#4A5568]'}`}>{note}</p>}
    </div>
);

const Step = ({ n, label, children }: { n: number; label: string; children: React.ReactNode }) => (
    <li className="flex-1 flex flex-col gap-3 min-w-0">
        <p className="font-grotesk uppercase text-[10px] tracking-[0.18em] text-[#994700]">{n} · {label}</p>
        <div className="flex-1 flex flex-col justify-center gap-3">{children}</div>
    </li>
);

const Arrow = () => (
    <li aria-hidden className="self-center text-2xl leading-none text-[#FF7600] rotate-90 md:rotate-0">→</li>
);

const UserFlow = () => (
    <ol className="flex flex-col md:flex-row items-stretch gap-3">
        <Step n={1} label="Arrive">
            <Node title="Home" note="The promise, the problem and the platform" />
        </Step>
        <Arrow />
        <Step n={2} label="Explore">
            <Node title="Solutions" note="Inventory Intelligence · Procurement Intelligence" />
            <Node title="About" note="The story, team and beliefs" />
            <Node title="Resources" note="Blog · Case studies" />
        </Step>
        <Arrow />
        <Step n={3} label="Act">
            <Node strong title="Book a demo" note="A form that opens over the page, from the header or the closing section" />
        </Step>
    </ol>
);

export default UserFlow;
