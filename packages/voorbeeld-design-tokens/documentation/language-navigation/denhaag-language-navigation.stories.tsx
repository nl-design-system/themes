import { LanguageSwitcherLogic } from '@gemeente-denhaag/language-switcher';
import '@gemeente-denhaag/language-switcher/index.css';
import '@gemeente-denhaag/link/index.css';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  id: 'denhaag-language-navigation',
  title: 'Components/Language Navigation/Den Haag',
  component: LanguageSwitcherLogic,
  parameters: { actions: { disable: true } },
  argTypes: {
    label: {
      description: 'Title above the list of languages',
      control: { type: 'text' },
    },
    variant: {
      description: 'Render languages as links or as buttons',
      control: { type: 'inline-radio' },
      options: ['link', 'button'],
    },
  },
  args: {
    label: 'Kies een taal',
    variant: 'link',
    languages: [
      { id: 'nl', label: 'Nederlands', active: true, linkProps: { href: '#nl', hrefLang: 'nl', lang: 'nl' } },
      { id: 'en', label: 'English', linkProps: { href: '#en', hrefLang: 'en', lang: 'en' } },
      { id: 'de', label: 'Deutsch', linkProps: { href: '#de', hrefLang: 'de', lang: 'de' } },
      { id: 'fr', label: 'Français', linkProps: { href: '#fr', hrefLang: 'fr', lang: 'fr' } },
    ],
  },
} satisfies Meta<typeof LanguageSwitcherLogic>;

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
