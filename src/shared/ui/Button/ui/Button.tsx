import {
    variantClassName,
    baseClassName,
    type ButtonProps
} from "../model";

export const Button = ({
    children,
    onClick,
    type = 'button',
    variant = 'primary',
    disabled = false,
    'aria-label': ariaLabel,
}: ButtonProps) => {
    const className = `${baseClassName} ${variantClassName[variant]}`;

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            aria-label={ariaLabel}
            className={className}
        >
            {children}
        </button>
    )
}