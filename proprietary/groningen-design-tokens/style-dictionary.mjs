import { register } from '@tokens-studio/sd-transforms';
import StyleDictionary from 'style-dictionary';
import { typeDtcgDelegate } from 'style-dictionary/utils';
import { appendFile, readFile, writeFile } from 'node:fs/promises';
import { createConfig, colorSchemeDefaultPreprocessor } from '../../style-dictionary-config.mjs';

const build = async () => {
  const themeConfig = JSON.parse(await readFile('./src/config.json', 'utf-8'));

  StyleDictionary.registerPreprocessor({
    name: 'dtcg-delegate',
    preprocessor: typeDtcgDelegate,
  });

  StyleDictionary.registerPreprocessor(colorSchemeDefaultPreprocessor);

  register(StyleDictionary, {
    excludeParentKeys: true,
  });

  let sd = new StyleDictionary({
    ...createConfig({
      selector: `.${themeConfig.prefix}-theme`,
    }),
    preprocessors: [colorSchemeDefaultPreprocessor.name, 'tokens-studio', 'dtcg-delegate'],
    source: ['figma/**/groningen.tokens.json'],
  });

  await sd.cleanAllPlatforms();
  await sd.buildAllPlatforms();

  // Open Forms only applies its page layout (centering, background, header) under its
  // default `openforms-theme` class, and its theme class name field allows only one class.
  sd = new StyleDictionary({
    ...createConfig({
      className: 'openforms-theme',
      buildPath: 'dist/open-forms/',
    }),
    preprocessors: [colorSchemeDefaultPreprocessor.name, 'tokens-studio', 'dtcg-delegate'],
    source: ['figma/**/groningen.tokens.json'],
  });

  await sd.cleanAllPlatforms();
  await sd.buildAllPlatforms();

  // Some Open Forms styles are hardcoded and cannot be overridden with tokens, so append the
  // CSS overrides to the Open Forms theme. That way they ship in the same file.
  const openFormsOverrides = await readFile('./src/_open-forms-overrides.css', 'utf-8');
  await appendFile('dist/open-forms/theme.css', `\n${openFormsOverrides}`);

  // GPP-Woo gets its own theme file under its `gpp-woo-theme` class, so its design decisions do not
  // change other applications that use the theme.
  sd = new StyleDictionary({
    ...createConfig({
      className: 'gpp-woo-theme',
      buildPath: 'dist/gpp-woo/',
    }),
    preprocessors: [colorSchemeDefaultPreprocessor.name, 'tokens-studio', 'dtcg-delegate'],
    source: ['figma/**/groningen.tokens.json'],
  });

  await sd.cleanAllPlatforms();
  await sd.buildAllPlatforms();

  // GPP-Woo specific styles that are not in the design tokens, appended so they ship in the same file.
  const gppWooOverrides = await readFile('./src/_gpp-woo-overrides.css', 'utf-8');
  await appendFile('dist/gpp-woo/theme.css', `\n${gppWooOverrides}`);

  // GPP-Woo loads the Roboto font with its theme. An `@import` only works at the start of a
  // stylesheet, so put the font import before the theme.
  const font = await readFile('./src/font.scss', 'utf-8');
  const gppWooTheme = await readFile('dist/gpp-woo/theme.css', 'utf-8');
  await writeFile('dist/gpp-woo/theme.css', `${font}\n${gppWooTheme}`);
};

build();
