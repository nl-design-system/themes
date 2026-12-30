import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArticlePage } from '../../../../@demodam/article-page/index';
import * as Stories from '../../../../@demodam/article-page/index.stories';
// import reactMeta from '@nl-design-system-candidate/button-docs/stories/button.react.meta';

const meta = {
  id: 'ams-nieuwsbericht',
  title: 'Templates/Nieuwsbericht/Demodam',
  // ...reactMeta,
  // parameters: {
  //   ...((reactMeta as Meta).parameters ?? {}),
  //   actions: {
  //     ...((reactMeta as Meta).parameters?.actions ?? {}),
  //     disable: true,
  //   },
  // },
  component: ArticlePage,
  parameters: { actions: { disable: true } },
  args: {},
  argTypes: {},
  subcomponents: {
    // TODO: if it matters
    'ArticlePage.Body': ArticlePage.Body,
    // 'ArticlePage.Footer': ArticlePage.Footer,
    'ArticlePage.Header': ArticlePage.Header,
  },
} satisfies Meta<typeof ArticlePage>;

type Story = StoryObj<typeof meta>;

export default meta;

export const VoorbeeldTheme: Story = {
  ...Stories.ArticlePage,
  name: 'Voorbeeld theme',
  parameters: { theme: 'voorbeeld-theme' },
};

export const StartTheme: Story = {
  ...Stories.ArticlePage,
  name: 'Start theme',
  parameters: { theme: 'start-theme' },
};

export const DemodamTheme: Story = {
  ...Stories.ArticlePage,
  name: 'Demodam theme',
  parameters: { theme: 'ams-theme' },
};
