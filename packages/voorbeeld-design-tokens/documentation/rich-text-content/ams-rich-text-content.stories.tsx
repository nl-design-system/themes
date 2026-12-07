import { Heading, Paragraph, UnorderedList } from '@amsterdam/design-system-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { HTMLAttributes, PropsWithChildren } from 'react';

const Prose = ({ children, ...restProps }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) => (
  <div className="ams-prose" {...restProps}>
    {children}
  </div>
);

const meta = {
  id: 'ams-rich-text-content',
  title: 'Components/Rich Text Content/Amsterdam',
  component: Prose,
  parameters: { actions: { disable: true } },
  args: {
    children: (
      <>
        <Heading level={1}>Parkeervergunning aanvragen</Heading>
        <Paragraph>
          Woont u in een gebied waar u betaalt voor parkeren? Dan kunt u een parkeervergunning aanvragen.
        </Paragraph>
        <Heading level={2}>Wat heeft u nodig?</Heading>
        <UnorderedList>
          <UnorderedList.Item>Uw DigiD</UnorderedList.Item>
          <UnorderedList.Item>Het kenteken van uw auto</UnorderedList.Item>
          <UnorderedList.Item>Uw rekeningnummer</UnorderedList.Item>
        </UnorderedList>
        <Paragraph>U krijgt binnen 2 weken bericht van ons.</Paragraph>
      </>
    ),
  },
} satisfies Meta<typeof Prose>;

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
