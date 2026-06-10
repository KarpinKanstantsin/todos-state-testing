import { baseClassName, type InputProps } from "../model";

export const Input = ({
    value,
    onChange,
    onKeyDown,
    placeholder,
    disabled = false,
    id,
    name,
    autoComplete,
    'aria-label': ariaLabel,
}: InputProps) => {
    return (
        <input
            id={id}
            name={name}
            type="text"
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete={autoComplete}
            aria-label={ariaLabel}
            className={baseClassName}
        />
    );
  }