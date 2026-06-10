import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = 'primary' | 'secondary' | 'danger';

export type ButtonProps = Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'disabled' | 'onClick' | 'aria-label'> & {
    children: ReactNode;
    variant?: ButtonVariant;
}