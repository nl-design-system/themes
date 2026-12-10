import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from '@amsterdam/design-system-react';

const meta = {
  id: 'ams-logo',
  title: 'Components/Logo/Amsterdam',
  component: Logo,
  parameters: { actions: { disable: true } },
  args: {
    brand: 'amsterdam',
  },
} satisfies Meta<typeof Logo>;

type Story = StoryObj<typeof meta>;

export default meta;

export const VoorbeeldTheme: Story = {
  name: 'Voorbeeld theme',
  parameters: { theme: 'voorbeeld-theme' },
};

export const AmsterdamTheme: Story = {
  name: 'Amsterdam theme',
  parameters: { theme: 'ams-theme' },
};
