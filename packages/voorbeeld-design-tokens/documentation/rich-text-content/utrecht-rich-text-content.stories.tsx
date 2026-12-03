import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Heading1,
  Heading2,
  Paragraph,
  RichText,
  UnorderedList,
  UnorderedListItem,
} from '@utrecht/component-library-react/dist/css-module';

const meta = {
  id: 'utrecht-rich-text-content',
  title: 'Components/Rich Text Content/Utrecht',
  component: RichText,
  args: {
    children: (
      <>
        <Heading1>Parkeervergunning aanvragen</Heading1>
        <Paragraph>
          Woont u in een gebied waar u betaalt voor parkeren? Dan kunt u een parkeervergunning aanvragen.
        </Paragraph>
        <Heading2>Wat heeft u nodig?</Heading2>
        <UnorderedList>
          <UnorderedListItem>Uw DigiD</UnorderedListItem>
          <UnorderedListItem>Het kenteken van uw auto</UnorderedListItem>
          <UnorderedListItem>Uw rekeningnummer</UnorderedListItem>
        </UnorderedList>
        <Paragraph>U krijgt binnen 2 weken bericht van ons.</Paragraph>
      </>
    ),
  },
} satisfies Meta<typeof RichText>;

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
