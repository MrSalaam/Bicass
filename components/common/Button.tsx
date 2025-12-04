import { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline';
    children: React.ReactNode;
}

export default function Button({
    variant = 'primary',
    children,
    className = '',
    ...props
}: ButtonProps) {
    const baseStyles = "px-6 py-3 rounded-full font-medium transition-all duration-200";
    const variants = {
        primary: "bg-primary text-white hover:bg-primary-dark shadow-lg hover:shadow-xl",
        outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
