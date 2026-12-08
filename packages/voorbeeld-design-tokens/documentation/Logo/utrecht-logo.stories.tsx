import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo, LogoImage } from '@utrecht/component-library-react/dist/css-module';

const meta = {
  id: 'utrecht-logo',
  title: 'Components/Logo/Utrecht',
  component: Logo,
  args: {
    children: <LogoImage />,
  },
} satisfies Meta<typeof Logo>;

type Story = StoryObj<typeof meta>;

export default meta;

export const VoorbeeldTheme: Story = {
  name: 'Voorbeeld theme',
  parameters: { theme: 'voorbeeld-theme' },
};

export const UtrechtTheme: Story = {
  name: 'Utrecht theme',
  parameters: { theme: 'utrecht-theme' },
};
