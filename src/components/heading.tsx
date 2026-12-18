
interface HeadingProps {
    title: string;
    subtitle: string;
}

const Heading = ({ title, subtitle }: HeadingProps) => {
    return (
        <div className="flex flex-col items-center justify-center gap-1 md:gap-2 w-full text-center">
            <div className="uppercase text-base md:text-xl text-primary">{title}</div>
            <div className="font-wilkysta text-5xl md:text-6xl text-primary">{subtitle}</div>
        </div>
    );
};

export default Heading
