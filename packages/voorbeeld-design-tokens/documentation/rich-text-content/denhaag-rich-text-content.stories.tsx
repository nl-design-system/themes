import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { RichText } from '@gemeente-denhaag/rich-text';
import '@gemeente-denhaag/rich-text/index.css';
import { UnorderedList, UnorderedListItem } from '@utrecht/component-library-react/dist/css-module';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  id: 'denhaag-rich-text-content',
  title: 'Components/Rich Text Content/Den Haag',
  component: RichText,
  args: {
    children: (
      <>
        <Heading level={1}>Parkeervergunning aanvragen</Heading>
        <Paragraph>
          Woont u in een gebied waar u betaalt voor parkeren? Dan kunt u een parkeervergunning aanvragen.
        </Paragraph>
        <Heading level={2}>Wat heeft u nodig?</Heading>
        <UnorderedList className="denhaag-unordered-list">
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

export const DenHaagTheme: Story = {
  name: 'Den Haag theme',
  parameters: { theme: 'denhaag-theme' },
};
