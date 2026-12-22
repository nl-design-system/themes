import type { Meta, StoryObj } from '@storybook/react-vite';
import { RadioGroup } from '@utrecht/radio-group-react/css';

const meta = {
  id: 'utrecht-radio-group',
  title: 'Components/Radio Group/Utrecht',
  component: RadioGroup,
  parameters: { actions: { disable: true } },
  args: {
    label: 'Voor welk voertuig vraagt u een parkeervergunning aan?',
    description: 'U kunt per aanvraag één voertuig kiezen.',
    name: 'voertuig',
    options: [
      { value: 'auto', label: 'Personenauto', defaultChecked: true },
      { value: 'motor', label: 'Motor' },
      { value: 'bestelauto', label: 'Bestelauto' },
    ],
  },
} satisfies Meta<typeof RadioGroup>;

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
