import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'glass';
}

export const Card: React.FC<CardProps> = ({
    children,
    className = '',
    variant = 'default',
    style,
    ...props
}) => {
    const baseStyle: React.CSSProperties = {
        padding: '1.5rem',
        borderRadius: 'var(--radius)',
        border: '1px solid var(--border)',
        background: 'var(--card)',
        color: 'var(--card-foreground)',
        ...style
    };

    const glassStyle: React.CSSProperties = {
        ...baseStyle,
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(12px)',
        border: '1px solid var(--glass-border)',
        boxShadow: 'var(--glass-shadow)',
    };

    return (
        <div
            className={className}
            style={variant === 'glass' ? glassStyle : baseStyle}
            {...props}
        >
            {children}
        </div>
    );
};
