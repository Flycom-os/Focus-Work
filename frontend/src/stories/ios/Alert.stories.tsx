import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Alert, AlertItem, AlertModal } from '../../components/ios/Alert';

const meta: Meta<typeof Alert> = {
  title: 'Focus UI / Mobile UI / Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const OneActionLight: Story = {
  args: {
    title: 'Alert title',
    message: "Here's some alert text. It can span multiple lines if needed!",
    actions: [{ label: 'OK', variant: 'primary' }],
    layout: '1-action',
    theme: 'light',
  },
};

export const TwoActionsHorizontalLight: Story = {
  args: {
    title: 'Alert title',
    message: "Here's some alert text. It can span multiple lines if needed!",
    actions: [
      { label: 'Cancel', variant: 'secondary' },
      { label: 'Confirm', variant: 'primary' },
    ],
    layout: '2-horizontal',
    theme: 'light',
  },
};

export const TwoActionsVerticalLight: Story = {
  args: {
    title: 'Alert title',
    message: "Here's some alert text. It can span multiple lines if needed!",
    actions: [
      { label: 'Save Draft', variant: 'primary' },
      { label: 'Discard', variant: 'destructive' },
    ],
    layout: '2-vertical',
    theme: 'light',
  },
};

export const ThreeActionsLight: Story = {
  args: {
    title: 'Alert title',
    message: "Here's some alert text. It can span multiple lines if needed!",
    actions: [
      { label: 'Action 1', variant: 'primary' },
      { label: 'Action 2', variant: 'secondary' },
      { label: 'Cancel', variant: 'secondary' },
    ],
    layout: '3-vertical',
    theme: 'light',
  },
};

export const OneActionDark: Story = {
  args: {
    title: 'Alert title',
    message: "Here's some alert text. It can span multiple lines if needed!",
    actions: [{ label: 'Action', variant: 'primary' }],
    layout: '1-action',
    theme: 'dark',
  },
  render: (args) => (
    <div className="p-8 bg-black rounded-3xl flex justify-center">
      <Alert {...args} />
    </div>
  ),
};

export const TwoActionsHorizontalDark: Story = {
  args: {
    title: 'Alert title',
    message: "Here's some alert text. It can span multiple lines if needed!",
    actions: [
      { label: 'Action', variant: 'secondary' },
      { label: 'Action', variant: 'primary' },
    ],
    layout: '2-horizontal',
    theme: 'dark',
  },
  render: (args) => (
    <div className="p-8 bg-black rounded-3xl flex justify-center">
      <Alert {...args} />
    </div>
  ),
};

export const InteractiveModalDemo = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <div className="flex flex-col items-center gap-4 p-8 bg-gray-100 rounded-2xl font-mono">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => {
            setTheme('light');
            setIsOpen(true);
          }}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold cursor-pointer"
        >
          Open Light Alert Modal
        </button>
        <button
          type="button"
          onClick={() => {
            setTheme('dark');
            setIsOpen(true);
          }}
          className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-semibold cursor-pointer"
        >
          Open Dark Alert Modal
        </button>
      </div>

      <AlertModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Alert title"
        message="Here's some alert text. It can span multiple lines if needed!"
        actions={[
          { label: 'Cancel', variant: 'secondary' },
          { label: 'OK', variant: 'primary' },
        ]}
        layout="2-horizontal"
        theme={theme}
      />
    </div>
  );
};
