import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';

type NavLink = { href: string; text: string; type: 'hash' | 'route' };

const leftLinks: NavLink[] = [
    { href: "/work", text: "Work", type: 'route' },
    { href: "/about", text: "About", type: 'route' },
];

const rightLinks: NavLink[] = [
    { href: "/contact", text: "Contact", type: 'route' },
];

const navLinks = [...leftLinks, ...rightLinks];

// Framer motion variants for the menu
const menuVariants = {
    hidden: { y: "100%" },
    visible: { y: 0 },
    exit: { y: "100%" },
};

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const isMindlabs = location.pathname === '/work/mindlabs';
    const isPhCompass = location.pathname === '/work/phcompass';
    const isTaftampa = location.pathname === '/work/taftampa';
    // Superatom's hero is a dark, full-bleed panel: the header floats over it
    // (transparent, light text) so the hero's gradient runs right to the top.
    const isSuperatom = location.pathname === '/work/superatom';
    const linkTone = isSuperatom ? 'text-[#0D1738] hover:text-[#994700]' : 'text-gray-700 hover:text-[#dc7356]';

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    // Retry until the target section has mounted (handles navigating from another
    // route, where the home page's sections aren't in the DOM yet on click).
    const scrollToHash = (hash: string, attempt = 0) => {
        const target = document.getElementById(hash);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (attempt < 20) {
            setTimeout(() => scrollToHash(hash, attempt + 1), 100);
        }
    };

    // Smooth scrolling to sections
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const hash = href.split('#')[1];

        // If not on home page, navigate to home first
        if (location.pathname !== '/') {
            navigate('/');
        }
        scrollToHash(hash);

        // Close mobile menu if open
        setIsMenuOpen(false);
    };

    // Handle hash on page load
    useEffect(() => {
        if (location.hash && location.pathname === '/') {
            scrollToHash(location.hash.replace('#', ''));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location]);


    return (
        <div
            className={`${isSuperatom ? 'absolute top-0 inset-x-0' : 'relative'} z-[100] w-full flex justify-between items-center md:grid md:grid-cols-3 h-20 px-6 xs:px-4 md:px-16 max-w-[1280px] mx-auto py-4 transition-all`}
        >
            {/* Left Navigation (Desktop / Tablet) */}
            <nav className='hidden md:flex items-center justify-start'>
                {
                    leftLinks.map((link) => (
                        link.type === 'route' ? (
                            <Link
                                to={link.href}
                                key={link.href}
                                className={`cursor-pointer px-4 py-2 ${linkTone} hover:underline hover:underline-offset-4 font-medium transition-colors duration-300`}
                            >
                                {link.text}
                            </Link>
                        ) : (
                            <a
                                href={link.href}
                                key={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className={`cursor-pointer px-4 py-2 ${linkTone} hover:underline hover:underline-offset-4 font-medium transition-colors duration-300`}
                            >
                                {link.text}
                            </a>
                        )
                    ))
                }
            </nav>

            {/* LOGO */}
            <a href='/' aria-label='Oendrila Roy, home' className={`${isSuperatom ? 'text-[#0D1738]' : isMindlabs ? 'text-mindlabs-orange' : isPhCompass ? 'text-phcompass-teal' : isTaftampa ? 'text-taftampa-accent' : 'text-garden'} hover:text-[#dc7356] transition-colors duration-300 md:justify-self-center`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="76" height="40" viewBox="0 0 76 54" fill="none">
                    <path fillRule="evenodd" clipRule="evenodd" d="M54.0143 27C54.0143 41.9117 41.9228 54 27.0071 54C12.0915 54 0 41.9117 0 27C0 12.0883 12.0915 0 27.0071 0C41.9228 0 54.0143 12.0883 54.0143 27ZM38.3671 38.3732C28.133 48.6046 14.692 51.7556 8.34592 45.4113C1.99988 39.067 5.15179 25.6295 15.3859 15.3982C25.62 5.16678 39.0608 2.01571 45.407 8.36008C51.753 14.7044 48.6012 28.1418 38.3671 38.3732ZM59.9003 28.3608C58.5586 29.2387 56.9263 29.6777 55.0037 29.6777H55.9049C56.4498 29.6777 56.9738 29.692 57.4768 29.7207C56.688 29.7718 55.8637 29.7974 55.0037 29.7974H54.7034C56.5459 29.7974 57.9877 30.1267 59.0291 30.7853C60.0906 31.4438 60.8615 32.3317 61.3421 33.4492C61.8228 34.5467 62.1333 35.784 62.2733 37.1608C62.4135 38.5377 62.4938 39.9645 62.5136 41.441C62.5337 42.9177 62.5939 44.3446 62.694 45.7215C62.8142 47.0983 63.0944 48.3455 63.535 49.4631C63.9757 50.5606 64.6765 51.4385 65.6378 52.097C66.6191 52.7556 67.9811 53.0847 69.7232 53.0847C71.0451 53.0847 72.1564 52.9851 73.0578 52.7855C73.9589 52.6059 74.6497 52.3863 75.1304 52.127L75.0702 52.067C74.6497 52.2665 74.1591 52.4363 73.5984 52.5759C73.0377 52.7156 72.4369 52.7855 71.7961 52.7855C70.7346 52.7855 70.0136 52.3664 69.6332 51.5282C69.2527 50.6902 69.0423 49.5927 69.0024 48.2357C68.9623 46.8589 68.9323 45.3522 68.9122 43.7161C68.9122 42.0597 68.772 40.4134 68.4917 38.7771C68.2113 37.1209 67.6406 35.6142 66.7794 34.2573C65.9382 32.8804 64.6465 31.773 62.9041 30.935C61.5007 30.2519 59.6917 29.8472 57.4768 29.7207C59.6454 29.5803 61.5445 29.2467 63.1747 28.7199C65.4176 27.9816 67.1198 26.8241 68.2814 25.2477C69.4429 23.6513 70.0237 21.5562 70.0237 18.962C70.0237 16.3678 69.4028 14.2626 68.1612 12.6462C66.9196 11.01 65.1673 9.81266 62.9041 9.05437C57.1013 7.47624 50.8274 7.53063 47.3976 7.56033C46.9864 7.5639 46.6159 7.56711 46.2922 7.56711V7.68685C48.2149 7.68685 56.2055 8.28699 58.6086 9.58693C59.9102 10.1869 62.2634 11.5886 62.9643 13.2449C63.6653 14.8812 64.0157 16.7869 64.0157 18.962C64.0157 21.1371 63.6653 23.0327 62.9643 24.6492C62.2634 26.2456 61.242 27.4827 59.9003 28.3608Z" fill="currentColor" />
                </svg >
                {/* <a href="/">
                    <img src={Logo} alt="Logo" className="h-10 w-fit object-contain" />
                </a> */}
            </a >
            {/* Right Navigation (Desktop / Tablet) */}
            <nav className='hidden md:flex items-center justify-end' >
                {
                    rightLinks.map((link) => (
                        link.type === 'route' ? (
                            <Link
                                to={link.href}
                                key={link.href}
                                className={`cursor-pointer px-4 py-2 ${linkTone} hover:underline hover:underline-offset-4 font-medium transition-colors duration-300`}
                            >
                                {link.text}
                            </Link>
                        ) : (
                            <a
                                href={link.href}
                                key={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className={`cursor-pointer px-4 py-2 ${linkTone} hover:underline hover:underline-offset-4 font-medium transition-colors duration-300`}
                            >
                                {link.text}
                            </a>
                        )
                    ))
                }
                <Link
                    to="/resume"
                    className={`cursor-pointer px-4 py-2 ${linkTone} hover:underline hover:underline-offset-4 font-medium transition-colors duration-300`}
                >
                    Resume
                </Link>
            </nav >

            {/* Hamburger Icon (Mobile) */}
            < div className="md:hidden flex items-center" >
                <button onClick={toggleMenu} aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} className={`text-2xl ${isSuperatom && !isMenuOpen ? 'text-[#0D1738]' : ''}`}>
                    <motion.div
                        initial={{ rotate: 0 }}
                        animate={{ rotate: isMenuOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {isMenuOpen ? (
                            // Close (X) Icon
                            <motion.svg
                                key="close"
                                className="w-8 h-8"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </motion.svg>
                        ) : (
                            // Hamburger Icon
                            <motion.svg
                                key="menu"
                                className="w-8 h-8"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </motion.svg>
                        )}
                    </motion.div>
                </button>
            </div >

            {/* Mobile Navigation (Slide-In) */}
            <AnimatePresence>
                {
                    isMenuOpen && (
                        <motion.div
                            className="!fixed top-20 right-0 left-0 h-[calc(100dvh-80px)] w-full background z-50"
                            variants={menuVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            transition={{ type: 'tween', duration: 0.4 }}
                        >
                            <nav className="flex flex-col items-center space-y-16 mt-10">
                                {navLinks.map((link) => (
                                    link.type === 'route' ? (
                                        <Link
                                            key={link.href}
                                            to={link.href}
                                            onClick={() => setIsMenuOpen(false)}
                                            className="cursor-pointer px-4 py-2 text-3xl text-gray-700 hover:text-[#dc7356] hover:underline hover:underline-offset-4 transition-colors duration-300"
                                        >
                                            {link.text}
                                        </Link>
                                    ) : (
                                        <a
                                            key={link.href}
                                            href={link.href}
                                            onClick={(e) => handleNavClick(e, link.href)}
                                            className="cursor-pointer px-4 py-2 text-3xl text-gray-700 hover:text-[#dc7356] hover:underline hover:underline-offset-4 transition-colors duration-300"
                                        >
                                            {link.text}
                                        </a>
                                    )
                                ))}
                                <Link
                                    to="/resume"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="cursor-pointer px-4 py-2 text-3xl text-gray-700 hover:text-[#dc7356] hover:underline hover:underline-offset-4 transition-colors duration-300"
                                >
                                    Resume
                                </Link>
                            </nav>
                        </motion.div>
                    )
                }
            </AnimatePresence >
        </div >
    );
};

export default Header;
