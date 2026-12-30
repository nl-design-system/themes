import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: [
    // TODO: It's POC, and it's not the main reason of the POC, so I'm not gonna spend much more on it
    {
      directory: '../../../packages',
      files: '*-design-tokens/documentation/*.mdx',
      titlePrefix: 'Themes',
    },
    {
      directory: '../../../packages',
      files: '*-design-tokens/documentation/*.stories.{ts,tsx}',
      titlePrefix: 'Themes',
    },
    {
      directory: '../../../packages',
      files: 'voorbeeld-design-tokens/documentation/*/**.{ts,tsx,md,mdx}',
    },
    {
      directory: '../../../packages',
      files: 'voorbeeld-design-tokens/documentation/**/*.docs.{md,mdx}',
    },
    {
      directory: '../../../proprietary',
      files: '*/documentation/*.mdx',
      titlePrefix: 'Organisaties',
    },
    {
      directory: '../../../proprietary',
      files: '*/documentation/*.stories.ts',
      titlePrefix: 'Organisaties',
    },

    '../src/**/*.mdx',
    '../src/**/*.stories.{ts,tsx}',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  core: {
    disableTelemetry: true,
    disableWhatsNewNotifications: true,
    enableCrashReports: false,
  },
  addons: [
    '@storybook/addon-docs',
    // Drawer addons, in order
    '@storybook/addon-a11y',
    'storybook/actions',
    // Toolbar addons, in order
    'storybook/viewport',
    'storybook/highlight',
    // TODO: Addon: Show and copy HTML
  ],
  staticDirs: ['../../voorbeeld-design-tokens/documentation/assets'],
  viteFinal: async (config) => {
    config.esbuild = {
      ...config.esbuild,
      jsx: 'automatic',
    };
    return config;
  },
};

export default config;
