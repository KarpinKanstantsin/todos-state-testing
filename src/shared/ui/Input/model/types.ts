import type { InputHTMLAttributes } from "react";

export type InputProps = Pick<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'onChange' | 'onKeyDown' | 'placeholder' | 'disabled' | 'id' | 'name' | 'autoComplete'
> & {
  'aria-label': string;
};