import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    className = '',
    id,
    ...props
}) => {
    const inputId = id || props.name || Math.random().toString(36).substr(2, 9);

    return (
        <div className={`input-group ${className}`} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {label && (
                <label
                    htmlFor={inputId}
                    style={{
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        color: 'var(--foreground)'
                    }}
                >
                    {label}
                </label>
            )}
            <input
                id={inputId}
                className="glass"
                style={{
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius)',
                    border: error ? '1px solid #ef4444' : '1px solid var(--input)',
                    background: 'var(--background)', // Override glass for input readability or keep slightly transparent
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    color: 'var(--foreground)'
                }}
                onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--primary)';
                    e.currentTarget.style.boxShadow = `0 0 0 2px var(--primary)`;
                }}
                onBlur={(e) => {
                    e.currentTarget.style.borderColor = error ? '#ef4444' : 'var(--input)';
                    e.currentTarget.style.boxShadow = 'none';
                }}
                {...props}
            />
            {error && (
                <span style={{ fontSize: '0.75rem', color: '#ef4444' }}>
                    {error}
                </span>
            )}
        </div>
    );
};
