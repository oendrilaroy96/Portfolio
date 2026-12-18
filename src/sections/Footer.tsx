import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import FooterCat from '../components/FooterCat';

const EMAIL = 'oendrilaroy96@gmail.com';

const quickLinks: { href: string; text: string; kind: 'hash' | 'route' | 'file' | 'external' }[] = [
    { href: '/work', text: 'Work', kind: 'route' },
    { href: '/about', text: 'About', kind: 'route' },
    { href: '/resume', text: 'Resume', kind: 'route' },
    { href: 'https://www.linkedin.com/in/oendrilaroy/', text: 'LinkedIn', kind: 'external' },
];

const Footer = () => {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <>
        <FooterCat />
        <footer id="contact" className="relative w-full overflow-hidden bg-[#FAE8C1] px-6 xs:px-4 md:px-16 pt-16 md:pt-24 pb-6">
            <div className="mx-auto w-full max-w-[1024px]">
            {/* Top row: headline + button (left)  |  blurb + links (right) —
                centred as a single column on mobile, matching every other
                section's mobile treatment; back to the original left/right
                split from md: up. */}
            <div className="flex flex-col items-center text-center gap-12 md:flex-row md:items-start md:justify-between md:text-left">
                {/* Left */}
                <div className="max-w-md flex flex-col items-center md:items-start">
                    <h2 className="font-wilkysta text-[#627951] text-4xl xs:text-3xl md:text-5xl" style={{ lineHeight: 1 }}>
                        Got a project in<br />mind? Let&rsquo;s talk.
                    </h2>
                    <motion.div
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        className="mt-6 inline-block"
                    >
                        <Link
                            to="/contact"
                            className="inline-block rounded-full bg-coral-deep px-6 py-2.5 text-sm text-white transition-colors hover:bg-[#9c4a35]"
                        >
                            Drop a line
                        </Link>
                    </motion.div>
                </div>

                {/* Right */}
                <div className="max-w-xs flex flex-col items-center md:items-start">
                    <p className="text-sm leading-relaxed text-[#383630]">
                        I&rsquo;m open to freelance projects and full-time roles. Physical, digital, or
                        somewhere in between: if you&rsquo;ve got a problem worth defining, I&rsquo;d love to hear about it.
                    </p>
                    <nav className="mt-6 flex gap-6 text-sm text-[#383630]">
                        {quickLinks.map((link) => (
                            link.kind === 'route' ? (
                                <Link
                                    key={link.text}
                                    to={link.href}
                                    className="transition-colors hover:text-[#627951]"
                                >
                                    {link.text}
                                </Link>
                            ) : (
                                <a
                                    key={link.text}
                                    href={link.href}
                                    target={link.kind === 'external' || link.kind === 'file' ? '_blank' : undefined}
                                    rel={link.kind === 'external' || link.kind === 'file' ? 'noopener noreferrer' : undefined}
                                    className="transition-colors hover:text-[#627951]"
                                >
                                    {link.text}
                                </a>
                            )
                        ))}
                    </nav>
                </div>
            </div>

            {/* Center decorative icons */}
            <div className="mt-12 flex items-center justify-center gap-8 text-2xl select-none">
                <span role="img" aria-label="cat">🐈</span>
                <span role="img" aria-label="person doing yoga">🧘</span>
                <span role="img" aria-label="coffee">☕</span>
            </div>

            {/* Oversized email watermark — clamp's minimum is small enough
                that the full address stays on one line down to a 320px
                screen instead of overflowing past the section's padding. */}
            <a
                href={`mailto:${EMAIL}`}
                className="mt-6 block w-full text-center font-merriweather font-bold leading-none text-[#DDBF7A] whitespace-nowrap"
                style={{ fontSize: 'clamp(1.1rem, 6vw, 6.5rem)' }}
            >
                {EMAIL}
            </a>

            {/* Bottom row — stacked and centred on mobile, back to the
                original left/right split from md: up. */}
            <div className="mt-10 flex flex-col items-center gap-2 text-center md:flex-row md:items-center md:justify-between md:text-left text-xs text-[#8F4632]">
                <span>&copy; 2026 Oendrila Roy</span>
                <button onClick={scrollToTop} className="transition-opacity hover:opacity-70">
                    Back to top &uarr;
                </button>
            </div>
            </div>
        </footer>
        </>
    );
};

export default Footer;
