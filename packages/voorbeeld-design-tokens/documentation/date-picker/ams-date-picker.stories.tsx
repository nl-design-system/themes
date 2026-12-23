import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker } from '@amsterdam/design-system-react';

const meta = {
  id: 'ams-date-picker',
  title: 'Components/Date Picker/Amsterdam',
  component: DatePicker,
  parameters: { actions: { disable: true } },
  args: {
    defaultMonth: new Date(2026, 0, 1),
    onChange: () => {},
    value: new Date(2026, 0, 15),
  },
  argTypes: {},
} satisfies Meta<typeof DatePicker>;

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
