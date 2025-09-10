import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '@/App';

describe.skip('App search UI', () => {
  it('filters results as you type', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/Search commands/i);
    await userEvent.type(input, 'approval');
    expect(await screen.findByText(/Approval modes/)).toBeInTheDocument();
  });
});
