import { render, screen } from "@testing-library/react"
import { HomePage } from "./HomePage"

it(
    'renders navigation links to all todo implementations',
    () => {
        render(<HomePage />);
        expect(screen.getByRole('link', { name: /jotai/i })).toHaveAttribute('href', '/jotai');
    },
);
