import { ReactNode, ButtonHTMLAttributes, useEffect, useRef } from 'react';
import { attachCatPaw } from './catPaw';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    icon?: ReactNode;
    iconPosition?: 'left' | 'right';
    loading?: boolean;
}

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    icon,
    iconPosition = 'right',
    loading = false,
    disabled,
    className = '',
    ...props
}: ButtonProps) => {
    const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed';

    // Colour system: coral marks motion/emphasis (primary — the coloured
    // headline elements lead into), green marks an action the user takes.
    const variantClasses = {
        primary: 'bg-[#C87156] hover:bg-[#BD6A4F] text-[#F7E9C6] font-semibold',
        // A tinted fill (not plain white) so this doesn't read as just another
        // white-bordered card/tag next to skills pills and stat cards — the
        // tint alone marks it as the interactive element in that cluster.
        // Inverts to a solid fill on hover for unambiguous click feedback.
        secondary: 'bg-garden/10 backdrop-blur-sm border border-garden text-garden hover:bg-garden hover:text-white',
        ghost: 'text-primary hover:bg-primary/10',
    };

    const sizeClasses = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    };

    const wrapRef = useRef<HTMLSpanElement>(null);
    const btnRef = useRef<HTMLButtonElement>(null);
    const withPaw = variant === 'primary' && !disabled && !loading;
    useEffect(() => {
        if (!withPaw || !wrapRef.current || !btnRef.current) return;
        return attachCatPaw(wrapRef.current, btnRef.current);
    }, [withPaw]);

    const button = (
        <button
            ref={btnRef}
            className={`${withPaw ? 'cp__btn ' : ''}${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <span className="animate-spin">⏳</span>
            ) : (
                <>
                    {icon && iconPosition === 'left' && <span>{icon}</span>}
                    {children}
                    {icon && iconPosition === 'right' && <span className="group-hover:translate-x-1 transform duration-300 ease-in-out">{icon}</span>}
                </>
            )}
        </button>
    );

    if (variant !== 'primary') return button;
    // primary buttons get the cat paw; the wrapper holds the paw layers around the button
    return (
        <span ref={wrapRef} className={`cp relative ${className.includes('w-full') ? 'flex w-full' : 'inline-flex'}`}>
            {button}
        </span>
    );
};

export default Button;
