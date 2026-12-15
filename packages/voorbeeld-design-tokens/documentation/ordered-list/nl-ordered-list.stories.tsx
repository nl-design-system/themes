import type { Meta, StoryObj } from '@storybook/react-vite';
import { OrderedList } from '@nl-design-system-candidate/ordered-list-react/css';
import * as Stories from '@nl-design-system-candidate/ordered-list-docs/stories/ordered-list.stories';
import reactMeta from '@nl-design-system-candidate/ordered-list-docs/stories/ordered-list.react.meta';

const meta = {
  id: 'nl-ordered-list',
  title: 'Components/Ordered List/Candidate',
  ...reactMeta,
  parameters: {
    ...((reactMeta as Meta).parameters ?? {}),
    actions: {
      ...((reactMeta as Meta).parameters?.actions ?? {}),
      disable: true,
    },
  },
} satisfies Meta<typeof OrderedList>;

type Story = StoryObj<typeof meta>;

export default meta;

export const VoorbeeldTheme: Story = {
  ...Stories.OrderedList,
  name: 'Voorbeeld theme',
  parameters: {
    theme: 'voorbeeld-theme',
  },
};

export const StartTheme: Story = {
  ...Stories.OrderedList,
  name: 'Start theme',
  parameters: {
    theme: 'start-theme',
  },
};
