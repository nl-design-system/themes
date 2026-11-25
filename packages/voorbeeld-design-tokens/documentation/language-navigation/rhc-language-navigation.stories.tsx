import {
  LanguageNavigationContent,
  LanguageNavigationItem,
  LanguageNavigationRoot,
  LanguageNavigationTrigger,
} from '@rijkshuisstijl-community/components-react';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  id: 'rhc-language-navigation',
  title: 'Components/Language Navigation/Rijkshuisstijl Community',
  component: LanguageNavigationRoot,
  parameters: { actions: { disable: true } },
  argTypes: {
    defaultOpen: {
      description: 'Whether the list of languages is open on first render',
      control: { type: 'boolean' },
    },
    defaultSelectedLanguage: {
      description: 'Name of the selected language, in that language',
      control: { type: 'text' },
    },
  },
  args: {
    'aria-label': 'Taalkeuze',
    defaultOpen: true,
    defaultSelectedLanguage: 'Nederlands',
  },
  render: (args) => (
    <LanguageNavigationRoot {...args}>
      <LanguageNavigationTrigger />
      <LanguageNavigationContent>
        <LanguageNavigationItem href="#nl" lang="nl" languageName="Nederlands" />
        <LanguageNavigationItem href="#en" lang="en" languageName="English" localLanguageName="Engels" />
        <LanguageNavigationItem href="#de" lang="de" languageName="Deutsch" localLanguageName="Duits" />
        <LanguageNavigationItem href="#fr" lang="fr" languageName="Français" localLanguageName="Frans" />
      </LanguageNavigationContent>
    </LanguageNavigationRoot>
  ),
} satisfies Meta<typeof LanguageNavigationRoot>;

type Story = StoryObj<typeof meta>;

export default meta;

export const VoorbeeldTheme: Story = {
  name: 'Voorbeeld theme',
  parameters: { theme: 'voorbeeld-theme' },
};

export const RijkshuisstijlTheme: Story = {
  name: 'Rijkshuisstijl Community theme',
  parameters: { theme: 'rhc-theme' },
};
