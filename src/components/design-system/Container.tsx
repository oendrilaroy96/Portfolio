import { ReactNode } from 'react';

interface ContainerProps {
    children: ReactNode;
    maxWidth?: 'narrow' | 'default' | 'wide' | 'full';
    className?: string;
}

const Container = ({ children, maxWidth = 'default', className = '' }: ContainerProps) => {
    const maxWidthClasses = {
        narrow: 'max-w-3xl',      // 768px
        default: 'max-w-7xl',     // 1280px
        wide: 'max-w-[1536px]',   // 1536px
        full: 'max-w-full',
    };

    return (
        <div className={`w-full mx-auto px-6 xs:px-4 md:px-10 lg:px-20 ${maxWidthClasses[maxWidth]} ${className}`}>
            {children}
        </div>
    );
};

export default Container;
