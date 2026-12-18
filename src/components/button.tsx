interface ButtonProps {
    text: string;
}

const Button = ({ text }: ButtonProps) => {
    return (
        <div className="w-fit px-8 py-4 rounded-full uppercase text-sm bg-gradient-to-tr from-tuft-bush-50 hover:from-tuft-bush-300 via-tuft-bush-300 hover:via-tuft-bush-50 to-tuft-bush-50 hover:to-tuft-bush-300 border border-tuft-bush-200 cursor-pointer transition-colors duration-300 ease-in-out whitespace-nowrap">
            {text}
        </div>
    );
};

export default Button;