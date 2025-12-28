import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    size = 'md',
    isLoading,
    className = '',
    ...props
}) => {
    const baseClass = 'btn';
    const variantClass = {
        primary: 'btn-primary',
        secondary: 'btn-secondary', // You might need to add this to globals.css if missing
        outline: 'btn-outline',
        ghost: 'btn-ghost' // Add to globals if needed
    }[variant];

    // Size logic could be added here if needed, utilizing CSS vars or utility classes

    return (
        <button
            className={`${baseClass} ${variantClass} ${className}`}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading ? 'Loading...' : children}
        </button>
    );
};
