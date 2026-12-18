import { motion } from 'framer-motion';
import NextProject from '../NextProject';
import ZoomImage from './ZoomImage';
import usePageMeta from '../usePageMeta';
import { fadeUp, Eyebrow, Heading, Body, SectionHeader } from './CaseStudyTypography';

export interface ProductPageProps {
    slug: string;
    eyebrow: string;
    title: React.ReactNode;
    metaTitle: string;
    metaDescription: string;
    heroImage: string;
    heroAlt: string;
    facts: { label: string; value: string }[];
    overview: string[];
    scope: string;
    gallery: { src: string; alt: string; caption: string }[];
    note: string;
    parent: { label: string; to: string };
}

/* A lighter case-study layout for a piece of work that sits inside a bigger project
   (a platform or an internal dashboard). */
const ProductPage = (p: ProductPageProps) => {
    usePageMeta(p.metaTitle, p.metaDescription);
    return (
        <div>
            <section className="pt-24 md:pt-28 px-6 xs:px-4 md:px-12 xl:px-24 max-w-7xl mx-auto flex flex-col gap-6">
                <Eyebrow>{p.eyebrow}</Eyebrow>
                <Heading level={1} className="md:!leading-[80px]">{p.title}</Heading>
            </section>

            <motion.div {...fadeUp} className="w-full max-w-6xl mx-auto mt-10 md:mt-14 px-6 xs:px-4 md:px-12 xl:px-24">
                <img src={p.heroImage} alt={p.heroAlt} className="w-full h-fit rounded-2xl border border-[#e4e3de]" />
            </motion.div>

            <div className="max-w-7xl mx-auto px-6 xs:px-4 md:px-12 xl:px-24 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 xl:gap-20">
                <aside className="flex flex-col gap-5 pt-10 pb-6 lg:sticky lg:top-0 lg:self-start lg:h-fit">
                    <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">Project Facts</p>
                    <div className="flex flex-col gap-4">
                        {p.facts.map((m) => (
                            <div key={m.label} className="flex flex-col gap-1">
                                <p className="font-grotesk uppercase text-[#6b6962] text-[10px] tracking-widest">{m.label}</p>
                                <p className="font-grotesk text-[#1a1916] text-sm leading-snug">{m.value}</p>
                            </div>
                        ))}
                    </div>
                </aside>

                <main className="flex flex-col">
                    <section className="pt-14 pb-14 flex flex-col gap-8 md:gap-6">
                        <SectionHeader number="01" label="Overview" />
                        <div className="flex flex-col gap-5 max-w-2xl">
                            {p.overview.map((t) => <Body key={t}>{t}</Body>)}
                        </div>
                        <div className="flex flex-col gap-3 pt-2">
                            <p className="font-grotesk uppercase text-[#6b6962] text-[11px] tracking-[0.15em]">My Scope</p>
                            <p className="font-grotesk text-[#1a1916] text-sm leading-relaxed">{p.scope}</p>
                        </div>
                    </section>

                    <section className="pt-14 pb-14 border-t border-[#e4e3de] flex flex-col gap-8 md:gap-6">
                        <SectionHeader number="02" label="The Design" />
                        {p.gallery.map((g) => (
                            <motion.div key={g.src} {...fadeUp} className="flex flex-col gap-3">
                                <ZoomImage src={g.src} alt={g.alt} className="rounded-xl w-full" />
                                <p className="font-grotesk text-[#6b6962] text-xs">{g.caption}</p>
                            </motion.div>
                        ))}
                    </section>

                    <section className="pt-14 pb-10 border-t border-[#e4e3de] flex flex-col gap-5">
                        <SectionHeader number="03" label="Status" />
                        <div className="max-w-2xl flex flex-col gap-4">
                            <Body>{p.note}</Body>
                            <a href={p.parent.to} className="font-grotesk text-sm text-[#1a1916] hover:underline underline-offset-4 w-fit">
                                {p.parent.label} →
                            </a>
                        </div>
                    </section>
                </main>
            </div>
            <NextProject currentSlug={p.slug} />
        </div>
    );
};

export default ProductPage;
