import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import MeImg from '../assets/About/palace.webp';
import SkillsMarquee from '../components/SkillsMarquee';
import Button from '../components/design-system/Button';
import PeekCat from '../components/PeekCat';

const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.6, ease: 'easeOut' as const },
};

const SKILLS = ['Product Design', 'UX Strategy', 'Design Systems', 'Frontend Development'];

const STATS = [
    { value: '4+', label: 'Years Experience' },
    { value: '10+', label: 'Projects' },
    { value: '15+', label: 'Satisfied Clients' },
];

const AboutTeaser = () => {
    return (
        <section id="about" className="w-full max-w-[1280px] mx-auto px-6 xs:px-4 md:px-16 py-10 md:pt-10 md:pb-16 overflow-hidden">
            <h2 className="text-center font-wilkysta text-4xl xs:text-3xl md:text-[40px] text-spring-sky mb-12">
                About Me
            </h2>

            {/* Grid (not flex) so the button can sit in its own row below the
                text/skills/stats block without affecting what the image centers
                against — `items-center` only centers items within their own row,
                so the image (row 1) centers against just the text block (row 1),
                never against the button (row 2). */}
            <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-10 md:gap-16 items-center">
                <div className="relative w-full max-w-[280px] md:max-w-none shrink-0 mx-auto md:mx-0">
                    <PeekCat />
                    <motion.div {...fadeUp} className="relative z-10 bg-white rounded-2xl shadow-xl overflow-hidden">
                        <div className="h-[280px] md:h-[300px] bg-primary/40">
                            <img src={MeImg} alt="Oendrila Roy" className="w-full h-full object-cover object-bottom" />
                        </div>
                    </motion.div>
                </div>

                <div className="flex flex-col gap-5 text-center md:text-left min-w-0 w-full">
                    <motion.div
                        {...fadeUp}
                        className="flex flex-col gap-3 w-full md:max-w-xl"
                    >
                        <p className="font-grotesk text-sm md:text-base text-[#1a1916] leading-normal md:leading-relaxed text-justify md:text-left">
                            I’m a product designer with frontend development skills, working across product thinking, UX, systems, and implementation. I like staying close to the full product journey, from early problem definition to launch.
                        </p>
                        <p className="font-grotesk text-sm md:text-base text-[#1a1916] leading-normal md:leading-relaxed text-justify md:text-left">
                            My frontend background helps me design with technical constraints in mind and collaborate closely with developers.
                        </p>
                    </motion.div>

                    <motion.div
                        {...fadeUp}
                        transition={{ ...fadeUp.transition, delay: 0.1 }}
                        className="w-full"
                    >
                        <div className="md:hidden">
                            <SkillsMarquee
                                items={SKILLS}
                                pillClassName="shrink-0 font-grotesk text-sm text-coral-dark bg-coral/10 backdrop-blur-sm rounded-full px-4 py-1.5 select-none"
                            />
                        </div>
                        <div className="hidden md:flex flex-wrap gap-2.5">
                            {SKILLS.map((skill) => (
                                <span
                                    key={skill}
                                    className="font-grotesk text-sm text-coral-dark bg-coral/10 backdrop-blur-sm rounded-full px-4 py-1.5"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        {...fadeUp}
                        transition={{ ...fadeUp.transition, delay: 0.2 }}
                        className="grid grid-cols-3 gap-3 pt-1"
                    >
                        {STATS.map((stat) => (
                            <div
                                key={stat.label}
                                className="bg-white border border-[#e4e3de] shadow-sm rounded-xl px-3 py-4 flex flex-col items-center justify-center gap-1 text-center"
                            >
                                <p className="font-merriweather font-bold text-2xl md:text-3xl leading-none text-garden">{stat.value}</p>
                                <p className="font-grotesk text-[11px] md:text-xs text-[#5f5f5f] leading-tight">{stat.label}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <div className="hidden md:block" />
                <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.3 }} className="mx-auto md:mx-0 w-fit">
                    <Link to="/about" className="inline-block">
                        <Button variant="secondary" size="sm">About me →</Button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutTeaser;
