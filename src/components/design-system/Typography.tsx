import { ReactNode } from 'react';

interface TypographyProps {
    children: ReactNode;
    className?: string;
}

export const DisplayHeading = ({ children, className = '' }: TypographyProps) => {
    return (
        <h1 className={`font-wilkysta text-6xl md:text-9xl text-primary ${className}`}>
            {children}
        </h1>
    );
};

export const SectionHeading = ({ children, className = '' }: TypographyProps) => {
    return (
        <h2 className={`font-wilkysta text-5xl md:text-7xl text-primary ${className}`}>
            {children}
        </h2>
    );
};

export const Heading = ({ children, className = '' }: TypographyProps) => {
    return (
        <h3 className={`font-wilkysta text-4xl md:text-5xl text-primary ${className}`}>
            {children}
        </h3>
    );
};

export const SubHeading = ({ children, className = '' }: TypographyProps) => {
    return (
        <h4 className={`font-wilkysta text-3xl md:text-4xl text-primary ${className}`}>
            {children}
        </h4>
    );
};

export const BodyText = ({ children, className = '' }: TypographyProps) => {
    return (
        <p className={`text-base md:text-lg font-light text-gray-700 ${className}`}>
            {children}
        </p>
    );
};

export const Caption = ({ children, className = '' }: TypographyProps) => {
    return (
        <p className={`text-sm font-light text-gray-600 ${className}`}>
            {children}
        </p>
    );
};
