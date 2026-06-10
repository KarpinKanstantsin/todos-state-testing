import type { ReactElement } from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";

export const renderWithProviders = (ui: ReactElement, options?: RenderOptions) => {
    return render(
        <BrowserRouter>
            {ui}
        </BrowserRouter>,
        options,
    );
}

export * from '@testing-library/react';
export { default as userEvent } from '@testing-library/user-event';
