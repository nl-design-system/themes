import type { Meta, StoryObj } from '@storybook/react-vite';
import { UnorderedList } from '@nl-design-system-candidate/unordered-list-react/css';
import * as Stories from '@nl-design-system-candidate/unordered-list-docs/stories/unordered-list.stories';
import reactMeta from '@nl-design-system-candidate/unordered-list-docs/stories/unordered-list.react.meta';

const meta = {
  id: 'nl-unordered-list',
  title: 'Components/Unordered List/Candidate',
  ...reactMeta,
  parameters: {
    ...((reactMeta as Meta).parameters ?? {}),
    actions: {
      ...((reactMeta as Meta).parameters?.actions ?? {}),
      disable: true,
    },
  },
} satisfies Meta<typeof UnorderedList>;

type Story = StoryObj<typeof meta>;

export default meta;

export const VoorbeeldTheme: Story = {
  ...Stories.UnorderedList,
  name: 'Voorbeeld theme',
  parameters: {
    theme: 'voorbeeld-theme',
  },
};

export const StartTheme: Story = {
  ...Stories.UnorderedList,
  name: 'Start theme',
  parameters: {
    theme: 'start-theme',
  },
};
