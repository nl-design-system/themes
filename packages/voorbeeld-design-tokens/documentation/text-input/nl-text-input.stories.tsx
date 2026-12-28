import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextInput } from '@nl-design-system-candidate/text-input-react/css';
import * as Stories from '@nl-design-system-candidate/text-input-docs/stories/text-input.stories';
import reactMeta from '@nl-design-system-candidate/text-input-docs/stories/text-input.react.meta';

const meta = {
  id: 'nl-text-input',
  title: 'Components/Text Input/Candidate',
  ...reactMeta,
  parameters: {
    ...((reactMeta as Meta).parameters ?? {}),
    actions: {
      ...((reactMeta as Meta).parameters?.actions ?? {}),
      disable: true,
    },
  },
} satisfies Meta<typeof TextInput>;

type Story = StoryObj<typeof meta>;

export default meta;

export const VoorbeeldTheme: Story = {
  ...Stories.TextInput,
  name: 'Voorbeeld theme',
  parameters: {
    theme: 'voorbeeld-theme',
  },
};

export const StartTheme: Story = {
  ...Stories.TextInput,
  name: 'Start theme',
  parameters: {
    theme: 'start-theme',
  },
};
