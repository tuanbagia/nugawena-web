import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import { StatusBadge } from '../StatusBadge';

describe('StatusBadge', () => {
  it('renders successfully with a valid status', () => {
    render(<StatusBadge status="ACTIVE" />);
    expect(screen.getByText('ACTIVE')).toBeInTheDocument();
  });

  it('renders gracefully when status is undefined', () => {
    const originalError = console.error;
    console.error = vi.fn();

    // @ts-expect-error Testing runtime undefined behavior
    render(<StatusBadge status={undefined} />);
    
    expect(console.error).not.toHaveBeenCalledWith(expect.stringContaining('Cannot read properties of undefined'));
    
    console.error = originalError;
  });

  it('applies correct class for ACTIVE status', () => {
    render(<StatusBadge status="ACTIVE" />);
    const badge = screen.getByText('ACTIVE');
    expect(badge).toHaveClass('bg-green-100');
  });

  it('applies correct class for PENDING status', () => {
    render(<StatusBadge status="PENDING" />);
    const badge = screen.getByText('PENDING');
    expect(badge).toHaveClass('bg-amber-100');
  });
});
