import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { AppClipCard } from '../../components/ios/AppClip';

const meta: Meta<typeof AppClipCard> = {
  title: 'Focus UI / Mobile UI / AppClip',
  component: AppClipCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    theme: {
      control: 'radio',
      options: ['light', 'dark'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof AppClipCard>;

export const AppClipLight: Story = {
  args: {
    title: 'Space Needle Experience',
    description: "Explore interactive 360° panoramas and audio guides for Seattle's iconic landmark.",
    theme: 'light',
  },
};

export const AppClipDark: Story = {
  args: {
    title: 'Electric Scooter Rental',
    description: 'Unlock this scooter in seconds and pay easily with Focus Pay.',
    theme: 'dark',
  },
};
