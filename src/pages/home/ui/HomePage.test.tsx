import { renderWithProviders, screen } from "@/shared/lib/test";
import { HomePage } from "./HomePage"

it(
    'renders navigation links to all todo implementations',
    () => {
        renderWithProviders(<HomePage />);
        expect(screen.getByRole('link', { name: /jotai/i })).toHaveAttribute('href', '/jotai');
    },
);
