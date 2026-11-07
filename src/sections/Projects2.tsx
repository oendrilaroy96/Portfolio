import Heading from '../components/heading'
// import Button from '../components/button'
import ProjectCard from '../components/projectCards';
import { Link } from 'react-router-dom';
// import Brokenatom from '../assets/Projects/Brokenatom/Cover.webp'
// import Spashta from '../assets/Projects/Spashta/Cover.webp'
import Taftampa from '../assets/Projects/TAFTAMPA/Cover.webp'
import Xenon from '../assets/Projects/Xenon/Cover.webp'
import Easywire from '../assets/Projects/Easywire/Cover.webp'
import RFlow from '../assets/Projects/Rflow/Cover.webp'
import Line from '../assets/CurveLine.svg'
import Button from '../components/button';



const projects = [
    {
        id: 1,
        link: '/projects/spashta',
        name: 'Spashta',
        image: 'https://imagedelivery.net/qTJ_dJUnesPwzrKwl9Y1uQ/665477ac-caa4-4382-2ff9-15bcde970000/public',
        description: 'Website Design & Development',
        year: 2025,
        borderColor: 'border-[#FFEF60]'
    },
    {
        id: 2,
        link: '/projects/brokenatom',
        name: 'Brokenatom',
        image: 'https://imagedelivery.net/qTJ_dJUnesPwzrKwl9Y1uQ/05e4b43e-758c-483b-d994-45a6a8863000/public',
        description: 'Website Development Project',
        year: 2025,
        borderColor: 'border-teal-200'
    },
    {
        id: 3,
        link: '/projects/taftampa',
        name: 'TAFTAMPA',
        image: Taftampa,
        description: 'App Design & Development',
        year: 2024,
        borderColor: 'border-amber-200'
    },
    {
        id: 4,
        link: '/projects/xenon',
        name: 'Xenon',
        image: Xenon,
        description: 'IOT App Frontend Development',
        year: 2023,
        borderColor: 'border-[#faeed7]'
    },
    {
        id: 5,
        link: '/projects/easywire',
        name: 'Easywire',
        image: Easywire,
        description: 'Website Design & Development',
        year: 2023,
        borderColor: 'border-[#d7e5f0]'
    },
    {
        id: 6,
        link: '/projects/rflow',
        name: 'R-Flow',
        image: RFlow,
        description: 'Website Design & Development',
        year: 2023,
        borderColor: 'border-black'
    },
];

const Projects = () => {
    return (
        <div id='projects' className='px-5 md:px-20 py-32 flex flex-col justify-center items-center gap-20'>
            <div className='relative'>
                <Heading
                    title="Projects"
                    subtitle="My Works"
                />
                <img src={Line} alt="Underline" className='absolute top-full left-1/4 w-full h-3 object-contain' />
            </div>
            <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project) => (
                        <Link to={project.link} key={project.id}>
                            <ProjectCard project={project} />
                        </Link>
                    ))}
                </div>
            </div>
            <Link to="/projects" className='hidden md:block'>
                <Button text="View all Projects" />
            </Link>
        </div>
    )
}

export default Projects
