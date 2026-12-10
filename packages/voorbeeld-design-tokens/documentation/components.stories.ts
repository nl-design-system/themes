import { ComponentStories } from '@nl-design-system-unstable/theme-toolkit/src/ComponentStories';
import type { Meta, StoryObj } from '@storybook/react-vite';
import config from '../src/config.json';
import tokens from '../dist/list.json';
import '@nl-design-system-unstable/basis-design-tokens/dist/index.css';

const meta = {
  title: 'Voorbeeld Thema',
  component: ComponentStories,
  parameters: { controls: { include: 'showAll' }, chromatic: { disableSnapshot: false } },
  args: { config, showAll: false, tokens, displayDesignTokens: false },
} satisfies Meta<typeof ComponentStories>;

type Story = StoryObj<typeof meta>;

export default meta;

// Chromatic has a limit of 25000 pixels per story, so we need to split them
// into multiple stories.

export const ComponentsPage1: Story = {
  name: 'Visual regression test (color-scheme: light, component 1 - 50)',
  args: {
    theme: `${config.prefix}-theme`,
    start: 0,
    end: 50,
  },
};

export const ComponentsPage2: Story = {
  name: 'Visual regression test (color-scheme: light, component 51 - 100)',
  args: {
    theme: `${config.prefix}-theme`,
    start: 51,
    end: 100,
  },
};

export const ComponentsPage3: Story = {
  name: 'Visual regression test (color-scheme: light, component 101 - 150)',
  args: {
    theme: `${config.prefix}-theme`,
    start: 101,
    end: 150,
  },
};

export const ComponentsPage4: Story = {
  name: 'Visual regression test (color-scheme: light, component 151 - ∞)',
  args: {
    theme: `${config.prefix}-theme`,
    start: 151,
  },
};

export const ComponentsDarkModePage1: Story = {
  name: 'Visual regression test (color-scheme: dark, component 1 - 50)',
  args: {
    theme: `${config.prefix}-theme ${config.prefix}-theme--color-scheme-dark`,
    start: 0,
    end: 50,
  },
};

export const ComponentsDarkModePage2: Story = {
  name: 'Visual regression test (color-scheme: dark, component 51 - 100)',
  args: {
    theme: `${config.prefix}-theme ${config.prefix}-theme--color-scheme-dark`,
    start: 51,
    end: 100,
  },
};

export const ComponentsDarkModePage3: Story = {
  name: 'Visual regression test (color-scheme: dark, component 101 - 150)',
  args: {
    theme: `${config.prefix}-theme ${config.prefix}-theme--color-scheme-dark`,
    start: 101,
    end: 150,
  },
};

export const ComponentsDarkModePage4: Story = {
  name: 'Visual regression test (color-scheme: dark, component 151 - ∞)',
  args: {
    theme: `${config.prefix}-theme ${config.prefix}-theme--color-scheme-dark`,
    start: 151,
  },
};

export const ComponentsFluid: Story = {
  name: 'Components (fluid design tokens)',
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    theme: `${config.prefix}-theme basis-design-tokens basis-design-tokens--fluid`,
  },
};
