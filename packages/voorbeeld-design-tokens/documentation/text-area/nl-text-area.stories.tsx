import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextArea } from '@nl-design-system-candidate/text-area-react/css';
import * as Stories from '@nl-design-system-candidate/text-area-docs/stories/text-area.stories';
import reactMeta from '@nl-design-system-candidate/text-area-docs/stories/text-area.react.meta';

const meta = {
  id: 'nl-text-area',
  title: 'Components/Text Area/Candidate',
  ...reactMeta,
  parameters: {
    ...((reactMeta as Meta).parameters ?? {}),
    actions: {
      ...((reactMeta as Meta).parameters?.actions ?? {}),
      disable: true,
    },
  },
} satisfies Meta<typeof TextArea>;

type Story = StoryObj<typeof meta>;

export default meta;

export const VoorbeeldTheme: Story = {
  ...Stories.TextArea,
  name: 'Voorbeeld theme',
  parameters: {
    theme: 'voorbeeld-theme',
  },
};

export const StartTheme: Story = {
  ...Stories.TextArea,
  name: 'Start theme',
  parameters: {
    theme: 'start-theme',
  },
};
