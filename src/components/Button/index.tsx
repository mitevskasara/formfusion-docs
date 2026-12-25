import { ButtonHTMLAttributes, forwardRef } from 'react';

import classes from './button.module.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'text';
    size?: 'small' | 'medium' | 'large';
    width?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            variant = 'primary',
            size = 'medium',
            width,
            type = 'button',
            className,
            style,
            children,
            ...rest
        },
        ref
    ) => (
        <button
            {...rest}
            ref={ref}
            type={type}
            className={[
                classes.button,
                classes[variant],
                classes[size],
                className
            ]
                .filter(Boolean)
                .join(' ')}
            style={width ? { ...style, width } : style}>
            {children}
        </button>
    )
);

Button.displayName = 'Button';

export default Button;
