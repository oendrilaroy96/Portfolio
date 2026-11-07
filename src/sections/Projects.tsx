import Heading from "../components/heading";
import Line from '../assets/CurveLine.svg'

const Projects = () => {
    return (
        <div className="w-full py-32">
            <div className='relative pb-20'>
                <Heading
                    title="Projects"
                    subtitle="My Works"
                />
                <img src={Line} alt="Underline" className='absolute top-24 left-16 w-full h-3 object-contain' />
            </div>
            {/* Parallax Section 1 */}
            <div
                className="flex justify-center items-center">
                <div className="w-full max-w-6xl h-96 bg-contain bg-no-repeat bg-center rounded-3xl bg-fixed border-4 bg-[url('https://images.unsplash.com/photo-1576153192396-180ecef2a715?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGRlc2lnbnxlbnwwfDB8MHx8fDI%3D')]"></div>
            </div>
            <div className="text-4xl p-12 max-w-4xl mx-auto">
                Scroll Up and Down this page to see the parallax scrolling effect.
                This div is just here to enable scrolling.
                <br />
                Tip: Try to remove the background-attachment property to remove the
                scrolling effect.
            </div>

            {/* Parallax Section 2 */}
            {/* <div
                className="flex flex-row justify-center items-center p-20 gap-20">
                <div className="w-full max-w-3xl h-96 bg-contain bg-no-repeat bg-left rounded-xl border-4 bg-fixed bg-[url('https://images.unsplash.com/photo-1558655146-d09347e92766?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGVzaWdufGVufDB8MXwwfHx8Mg%3D%3D')]"></div>
                <div className="w-full max-w-3xl h-96 bg-contain bg-no-repeat bg-right rounded-xl border-4 bg-fixed bg-[url('https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGVzaWdufGVufDB8MXwwfHx8Mg%3D%3D')]"></div>
            </div> */}
            <div className="flex items-center justify-center p-20 gap-20">
                <div
                    className="flex w-full justify-center items-center max-w-3xl h-96">
                    <div className="w-full max-w-3xl h-96 bg-cover bg-no-repeat bg-center rounded-xl border-4 bg-fixed bg-[url('https://images.unsplash.com/photo-1558655146-d09347e92766?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGVzaWdufGVufDB8MXwwfHx8Mg%3D%3D')]"></div>
                </div>
                <div
                    className="flex w-full justify-center items-center max-w-3xl h-96 relative">
                    <div className="w-full max-w-3xl h-96 bg-cover bg-no-repeat bg-center rounded-xl border-4 bg-fixed bg-[url('https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGVzaWdufGVufDB8MXwwfHx8Mg%3D%3D')]"></div>
                </div>
            </div>
            <div className="text-4xl p-12 max-w-4xl mx-auto">
                Scroll Up and Down this page to see the parallax scrolling effect.
                This div is just here to enable scrolling.
                <br />
                Tip: Try to remove the background-attachment property to remove the
                scrolling effect.
            </div>


        </div>
    );
};

export default Projects;
