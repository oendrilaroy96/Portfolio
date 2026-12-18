// import Cover from '../../assets/Projects/Spashta/ProjectCover.webp'
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import NextProject from '../../components/NextProject';
import ZoomImage from '../../components/project/ZoomImage';
import { Heading } from '../../components/project/CaseStudyTypography';

const projectDetails = [
    { label: "Client", value: "Spashta" },
    { label: "Role", value: "Design & Development" },
    { label: "Timeline", value: "2 months" },
    { label: "Year", value: "2025" },
    { label: "Team Size", value: "Solo" },
    { label: "Industry", value: "Agency" },
    { label: "Tools", value: "Figma, React, Tailwind CSS, Framer Motion" },
];
const Spashta = () => {
    const ref = useRef<HTMLDivElement>(null);

    // track scroll for this section
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "center center"],
    });

    // rotation & lift effect
    const rotateX = useTransform(scrollYProgress, [0, 1], [75, 0]);
    const y = useTransform(scrollYProgress, [0, 1], [150, 0]);
    const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

    return (
        <>
        <div className="pt-32 px-6 xs:px-4 md:px-16 max-w-[1152px] w-full mx-auto">
            <Heading level={1} colorClassName="text-coral-text" className="text-center w-full pb-12">
                Spashta
            </Heading>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className='space-y-8 w-full md:w-2/3 mx-auto pt-8'
            >
                <p className='text-base md:text-lg font-light text-center text-gray-700'>Spashta is a product hardware design company that already had a website, but they wanted to revamp it with a <strong className="text-coral-text">minimal and modern look </strong>. The goal was to simplify the visual language while keeping the brand's personality intact and ensuring the site felt <strong className="text-coral-text">crisp, intuitive, and clean</strong></p>
            </motion.div>
            <div ref={ref} className="h-[100vh] flex items-center justify-center overflow-hidden">
                <motion.img
                    src="https://imagedelivery.net/qTJ_dJUnesPwzrKwl9Y1uQ/98e214c7-9412-447e-638c-2b6161878f00/public"
                    alt="Cover"
                    className="max-w-5xl w-full mx-auto h-full object-contain"
                    style={{
                        rotateX,
                        y,
                        opacity,
                        transformPerspective: "1000px", // makes 3D look natural
                    }}
                />
            </div>
            <div className='flex flex-col md:flex-row gap-5 md:gap-20 py-20'>
                <div className='w-full md:w-2/3 space-y-20'>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className='space-y-8'
                    >
                        <h1 className="font-wilkysta text-4xl md:text-5xl text-coral-text">My Approach</h1>
                        <p className='text-base md:text-lg font-light text-gray-700'>Since I was handling both design and development, I started by having detailed conversations with the client to understand their aesthetic preferences, target audience, and business goals.</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className='space-y-8'
                    >
                        <h1 className="font-wilkysta text-4xl md:text-5xl text-coral-text">Design Process</h1>
                        <p className='text-base md:text-lg font-light text-gray-700'>The client emphasized <strong className="text-coral-text">minimalism </strong>—clean lines, generous white space, and a no-frills aesthetic. Using <strong className="text-coral-text">Figma</strong>, and based on the discovery inputs, I:</p>
                        <ul className="list-disc list-inside font-light text-gray-700 space-y-2">
                            <li>Created multiple wireframe options to explore structure and layout possibilities.</li>
                            <li>Finalized a clean visual direction with modern typography and strong visual hierarchy.</li>
                            <li>Chose a <strong className="text-coral-text">muted color palette</strong> to reflect the calm and focused nature of the brand.</li>
                            <li>Added <strong className="text-coral-text">subtle animations</strong> to enhance the experience without overpowering the simplicity.</li>
                        </ul>
                    </motion.div>

                    {/* Design Mockups Section */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className='space-y-6'
                    >
                        <h2 className="font-wilkysta text-3xl md:text-4xl text-coral-text text-center">Design Mockups</h2>
                        <div className="rounded-3xl overflow-hidden border-4 border-[#FAC1A8]/30 bg-gradient-to-br from-[#FAC1A8]/5 to-transparent p-4 shadow-2xl">
                            {/* Replace src with your actual design mockup image */}
                            <ZoomImage
                                src="https://via.placeholder.com/1200x800/FAC1A8/333333?text=Add+Your+Design+Mockup+Here"
                                alt="Design Mockup"
                                className="rounded-xl"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className='space-y-8'
                    >
                        <h1 className="font-wilkysta text-4xl md:text-5xl text-coral-text">Development</h1>
                        <p className='text-base md:text-lg font-light text-gray-700'>Once the design was finalized, I transitioned into development—ensuring that every visual detail was <strong className="text-coral-text">translated accurately</strong> into code. Since I had designed it myself, there was <strong className="text-coral-text">no gap between vision and execution</strong>.</p>
                        <p className='text-base md:text-lg font-light text-gray-700'>I used a lightweight, modern tech stack to build the site from scratch, focusing on:</p>
                        <ul className="list-disc list-inside font-light text-gray-700 space-y-2">
                            <li><strong className="text-coral-text">Responsiveness</strong> across devices.</li>
                            <li><strong className="text-coral-text">Optimized performance</strong>.</li>
                            <li><strong className="text-coral-text">Clean code structure</strong> for easy maintenance.</li>
                        </ul>
                    </motion.div>

                    {/* Website Screenshots Section */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className='space-y-6'
                    >
                        <h2 className="font-wilkysta text-3xl md:text-4xl text-coral-text text-center">Final Website</h2>
                        <div className="grid grid-cols-1 gap-6">
                            {/* Main hero screenshot */}
                            <div className="rounded-3xl overflow-hidden border-4 border-[#FAC1A8]/30 bg-gradient-to-br from-[#FAC1A8]/5 to-transparent p-4 shadow-2xl">
                                <ZoomImage
                                    src="https://via.placeholder.com/1200x800/FAC1A8/333333?text=Add+Homepage+Screenshot"
                                    alt="Website Homepage"
                                    className="rounded-xl"
                                />
                            </div>
                            {/* Two column layout for additional screenshots */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="rounded-2xl overflow-hidden border-2 border-[#FAC1A8]/20 bg-gradient-to-br from-[#FAC1A8]/5 to-transparent p-3 shadow-xl">
                                    <ZoomImage
                                        src="https://via.placeholder.com/600x400/FAC1A8/333333?text=Add+Screenshot+2"
                                        alt="Website Section 1"
                                        className="rounded-lg"
                                    />
                                </div>
                                <div className="rounded-2xl overflow-hidden border-2 border-[#FAC1A8]/20 bg-gradient-to-br from-[#FAC1A8]/5 to-transparent p-3 shadow-xl">
                                    <ZoomImage
                                        src="https://via.placeholder.com/600x400/FAC1A8/333333?text=Add+Screenshot+3"
                                        alt="Website Section 2"
                                        className="rounded-lg"
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className='space-y-8'
                    >
                        <h1 className="font-wilkysta text-4xl md:text-5xl text-coral-text">What Made This Unique</h1>
                        <ul className="list-disc list-inside font-light text-gray-700 space-y-2">
                            <li>Owning both design and development allowed me to <strong className="text-coral-text">maintain a tight feedback loop</strong> between aesthetics and functionality.</li>
                            <li>I could <strong className="text-coral-text">prototype and test animations and interactions instantly</strong>.</li>
                            <li>The design wasn't just visual—it extended into how the <strong className="text-coral-text">code felt</strong>: clean, lightweight, and efficient.</li>
                        </ul>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className='space-y-8'
                    >
                        <h1 className="font-wilkysta text-4xl md:text-5xl text-coral-text">Challenges & Solutions</h1>
                        <p className='text-base md:text-lg font-light text-gray-700'>One challenge was balancing <strong className="text-coral-text">minimalism with engagement</strong>—how to say more with less.</p>
                        <p className='text-base md:text-lg font-light text-gray-700'>I solved this by:</p>
                        <ul className="list-disc list-inside font-light text-gray-700 space-y-2">
                            <li>Creating a strong visual structure and layout rhythm.</li>
                            <li>Using <strong className="text-coral-text">strategic whitespace</strong> to guide the eye.</li>
                            <li>Focusing on <strong className="text-coral-text">subtle yet meaningful interactions</strong> that added depth without clutter</li>
                        </ul>
                    </motion.div>
                </div>
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className='w-full md:w-1/3'
                >
                    <div className="bg-gradient-to-br from-[#FAC1A8]/10 to-[#FAC1A8]/5 rounded-2xl p-6 md:p-8 backdrop-blur-sm border border-[#FAC1A8]/20">
                        {projectDetails.map((detail, index) => (
                            <div key={index} className="flex border-b border-[#FAC1A8]/30 py-4 justify-between flex-row">
                                <div className="font-medium text-gray-800">{detail.label}</div>
                                <div className="font-light text-gray-600">{detail.value}</div>
                            </div>
                        ))}
                        <a href='https://spashta.in/' target='_blank' className='flex flex-row gap-2 items-center mt-8 rounded-full bg-[#FAC1A8] hover:bg-[#f8b195] w-fit px-6 py-3 group transition-all duration-300 shadow-lg hover:shadow-xl'>
                            <div className="font-medium text-gray-800">Visit Website</div>
                            <div className='group-hover:translate-x-1 transform duration-300 ease-in-out'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3 12.013L20.789 12m-6.776 7L21 12l-6.988-7" strokeWidth="1.5" />
                                </svg>
                            </div>
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Full Gallery Section */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className='py-20 space-y-12'
            >
                <h2 className="font-wilkysta text-5xl md:text-7xl text-coral-text text-center">Visual Gallery</h2>

                {/* Mobile & Desktop Comparison */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 rounded-3xl overflow-hidden border-4 border-[#FAC1A8]/30 bg-gradient-to-br from-[#FAC1A8]/5 to-transparent p-4 shadow-2xl">
                        <ZoomImage
                            src="https://via.placeholder.com/1000x700/FAC1A8/333333?text=Desktop+View"
                            alt="Desktop View"
                            className="rounded-xl"
                        />
                    </div>
                    <div className="rounded-3xl overflow-hidden border-4 border-[#FAC1A8]/30 bg-gradient-to-br from-[#FAC1A8]/5 to-transparent p-4 shadow-2xl flex items-center">
                        <ZoomImage
                            src="https://via.placeholder.com/400x800/FAC1A8/333333?text=Mobile+View"
                            alt="Mobile View"
                            className="rounded-xl"
                        />
                    </div>
                </div>

                {/* Additional Screenshots Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="rounded-2xl overflow-hidden border-2 border-[#FAC1A8]/20 bg-gradient-to-br from-[#FAC1A8]/5 to-transparent p-3 shadow-xl hover:shadow-2xl transition-shadow duration-300"
                    >
                        <ZoomImage
                            src="https://via.placeholder.com/400x300/FAC1A8/333333?text=Detail+View+1"
                            alt="Detail 1"
                            className="rounded-lg"
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="rounded-2xl overflow-hidden border-2 border-[#FAC1A8]/20 bg-gradient-to-br from-[#FAC1A8]/5 to-transparent p-3 shadow-xl hover:shadow-2xl transition-shadow duration-300"
                    >
                        <ZoomImage
                            src="https://via.placeholder.com/400x300/FAC1A8/333333?text=Detail+View+2"
                            alt="Detail 2"
                            className="rounded-lg"
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="rounded-2xl overflow-hidden border-2 border-[#FAC1A8]/20 bg-gradient-to-br from-[#FAC1A8]/5 to-transparent p-3 shadow-xl hover:shadow-2xl transition-shadow duration-300"
                    >
                        <ZoomImage
                            src="https://via.placeholder.com/400x300/FAC1A8/333333?text=Detail+View+3"
                            alt="Detail 3"
                            className="rounded-lg"
                        />
                    </motion.div>
                </div>

                {/* Full Width Feature Screenshot */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="rounded-3xl overflow-hidden border-4 border-[#FAC1A8]/30 bg-gradient-to-br from-[#FAC1A8]/5 to-transparent p-4 shadow-2xl"
                >
                    <ZoomImage
                        src="https://via.placeholder.com/1400x600/FAC1A8/333333?text=Add+Feature+Highlight+Screenshot"
                        alt="Feature Highlight"
                        className="rounded-xl"
                    />
                </motion.div>
            </motion.div>

            {/* <div className='flex flex-row gap-10'>
                <iframe src="https://spashta.in/" height="600" width="50%" title="Iframe Example"></iframe>
                <iframe src="https://spashta.framer.ai/" height="600" width="50%" title="Iframe Example"></iframe>
            </div> */}
        </div >
        <NextProject currentSlug="spashta" />
        </>
    )
}

export default Spashta
