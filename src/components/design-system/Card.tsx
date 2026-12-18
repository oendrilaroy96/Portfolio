import { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    variant?: 'elevated' | 'outlined' | 'flat';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    className?: string;
}

const Card = ({ children, variant = 'elevated', padding = 'md', className = '' }: CardProps) => {
    const variantClasses = {
        elevated: 'bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur-sm border border-primary/20 shadow-lg',
        outlined: 'bg-transparent border-2 border-primary/30',
        flat: 'bg-background-surface',
    };

    const paddingClasses = {
        none: 'p-0',
        sm: 'p-4',
        md: 'p-6 md:p-8',
        lg: 'p-8 md:p-12',
    };

    return (
        <div className={`rounded-2xl ${variantClasses[variant]} ${paddingClasses[padding]} ${className}`}>
            {children}
        </div>
    );
};

export default Card;
