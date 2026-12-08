import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContactTimeline } from '@gemeente-denhaag/contact-timeline';
import '@gemeente-denhaag/contact-timeline/index.css';
import { DENHAAG_CONTACT_TIMELINE_PROPS } from '@nl-design-system-unstable/theme-toolkit/src/component-stories-denhaag';

const meta = {
  id: 'denhaag-contact-timeline',
  title: 'Components/Contact Timeline/Den Haag',
  component: ContactTimeline,
  args: DENHAAG_CONTACT_TIMELINE_PROPS,
} satisfies Meta<typeof ContactTimeline>;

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
