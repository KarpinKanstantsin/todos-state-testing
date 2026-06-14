import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FilterTabs } from './FilterTabs';

describe('FilterTabs', () => {
    it('marks active tab with aria-selected', () => {
        const onChange = jest.fn();

        render(<FilterTabs value="all" onChange={onChange} />);


        const allTab = screen.getByRole('tab', { name: 'All' });
        const activeTab = screen.getByRole('tab', { name: 'Active' });

        expect(allTab).toHaveAttribute('aria-selected', 'true');
        expect(activeTab).toHaveAttribute('aria-selected', 'false');
    });

    it('calls onChange when another tab is clicked', async () => {
        const user = userEvent.setup();
        const onChange = jest.fn();

        render(<FilterTabs value="all" onChange={onChange} />);

        const completedTab = screen.getByRole('tab', { name: 'Completed' });

        await user.click(completedTab);

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('completed');
    });

    it('does not call onChange when clicking already active tab', async () => {
        const user = userEvent.setup();
        const onChange = jest.fn();

        render(<FilterTabs value="active" onChange={onChange} />);

        await user.click(screen.getByRole('tab', { name: 'Active' }));

        expect(onChange).toHaveBeenCalledWith('active');
    });
});