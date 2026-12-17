import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Alert, AlertModal } from '../Alert';

describe('Alert Components', () => {
  it('renders alert title and message', () => {
    const handleAction = vi.fn();
    render(
      <Alert
        title="Delete Photo?"
        message="This photo will be deleted permanently."
        actions={[
          { label: 'Cancel', variant: 'secondary' },
          { label: 'Delete', variant: 'destructive', onClick: handleAction },
        ]}
        layout="2-horizontal"
      />
    );

    expect(screen.getByText('Delete Photo?')).toBeInTheDocument();
    expect(screen.getByText('This photo will be deleted permanently.')).toBeInTheDocument();

    const deleteBtn = screen.getByText('Delete');
    fireEvent.click(deleteBtn);
    expect(handleAction).toHaveBeenCalledTimes(1);
  });

  it('renders AlertModal when open and closes on action', () => {
    const handleClose = vi.fn();
    const handleConfirm = vi.fn();

    const { rerender } = render(
      <AlertModal
        isOpen={false}
        onClose={handleClose}
        title="Notice"
        message="Important information"
        actions={[{ label: 'OK', onClick: handleConfirm }]}
      />
    );

    expect(screen.queryByText('Notice')).not.toBeInTheDocument();

    rerender(
      <AlertModal
        isOpen={true}
        onClose={handleClose}
        title="Notice"
        message="Important information"
        actions={[{ label: 'OK', onClick: handleConfirm }]}
      />
    );

    expect(screen.getByText('Notice')).toBeInTheDocument();
    const okBtn = screen.getByText('OK');
    fireEvent.click(okBtn);

    expect(handleConfirm).toHaveBeenCalledTimes(1);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
