import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { ListingForm } from './ListingForm';

describe('ListingForm Component', () => {
  it('should render form fields', () => {
    render(<ListingForm onSubmit={vi.fn()} />);
    
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/price/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create listing/i })).toBeInTheDocument();
  });

  it('should call onSubmit with form data', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    
    render(<ListingForm onSubmit={onSubmit} />);
    
    await user.type(screen.getByLabelText(/title/i), 'Test Bakery');
    await user.type(screen.getByLabelText(/description/i), 'Fresh bread daily');
    await user.type(screen.getByLabelText(/price/i), '25.99');
    
    await user.click(screen.getByRole('button', { name: /create listing/i }));
    
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        title: 'Test Bakery',
        description: 'Fresh bread daily',
        price: 25.99,
        lat: expect.any(Number),
        lon: expect.any(Number)
      });
    });
  });

  it('should show validation errors for empty fields', async () => {
    const user = userEvent.setup();
    
    render(<ListingForm onSubmit={vi.fn()} />);
    
    await user.click(screen.getByRole('button', { name: /create listing/i }));
    
    expect(screen.getByText(/title is required/i)).toBeInTheDocument();
  });
});