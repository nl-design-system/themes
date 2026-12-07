import { convertTokenData, stripMeta, usesReferences } from 'style-dictionary/utils';
import StyleDictionary from 'style-dictionary';

const stringSort = (a, b) => (a === b ? 0 : a > b ? 1 : -1);

const sortByName = (a, b) => stringSort(a.name, b.name);

// The built-in `json` format ignores `outputReferences`, so this variant restores the original
// reference (e.g. `{basis.color.default.color-default}`) for every token that used one.
StyleDictionary.registerFormat({
  name: 'json/dtcg',
  format: function ({ dictionary, options }) {
    const { outputReferences, usesDtcg } = options;
    const tokens = dictionary.allTokens.map((token) => {
      const originalValue = token.original['$value'];
      const keepReference =
        typeof outputReferences === 'function' ? outputReferences(token, { dictionary, usesDtcg }) : outputReferences;
      return keepReference && usesReferences(originalValue) ? { ...token, $value: originalValue } : token;
    });
    const nestedTokens = convertTokenData(tokens, { output: 'object', usesDtcg });
    return `${JSON.stringify(stripMeta(nestedTokens, options['stripMeta']), null, 2)}\n`;
  },
});

const createConfig = ({
  backwardsCompatible = false,
  selector,
  source = ['src/**/tokens.json', 'src/**/*.tokens.json'],
  buildPath = 'dist/',
  className = '',
  useTokensStudioTransformGroup = true,
}) => {
  const prefix = selector ? selector.replace(/^\.(.+)-theme/, '$1') : '';
  let themeName = className || (prefix ? `${prefix}-theme` : 'theme');
  const transformGroup = useTokensStudioTransformGroup && !backwardsCompatible ? 'tokens-studio' : '';

  const legacyPlatforms = {
    legacyJson: {
      transformGroup: transformGroup,
      transforms: ['name/camel', 'attribute/cti', 'value/lowercase-none'],
      buildPath,
      files: [
        {
          destination: 'index.json',
          format: 'json/list',
        },
      ],
    },
    legacyCss: {
      transformGroup: transformGroup,
      transforms: ['name/kebab', 'value/lowercase-none'],
      buildPath,
      files: [
        {
          destination: 'design-tokens.css',
          format: 'css/variables',
          options: {
            selector: `.${themeName}`,
            outputReferences: true,
          },
        },
      ],
    },
    legacyLess: {
      transformGroup: transformGroup,
      transforms: ['name/kebab', 'value/lowercase-none'],
      buildPath,
      files: [
        {
          destination: 'index.less',
          format: 'less/variables',
          options: {
            outputReferences: true,
          },
        },
      ],
    },
    legacyScss: {
      transformGroup: transformGroup,
      transforms: ['name/kebab', 'value/lowercase-none'],
      buildPath,
      files: [
        {
          destination: 'index.scss',
          format: 'scss/variables',
          options: {
            outputReferences: true,
          },
        },
      ],
    },
    legacyJs: {
      transformGroup: transformGroup,
      transforms: ['name/camel', 'value/lowercase-none'],
      buildPath,
      files: [
        {
          destination: 'index.js',
          format: 'javascript/es6',
        },
      ],
    },
  };

  return {
    log: {
      verbosity: 'verbose',
    },
    hooks: {
      formats: {
        'json/list': function ({ dictionary }) {
          return JSON.stringify(dictionary.allTokens.sort(sortByName), null, '  ');
        },
      },
      transforms: {
        [lowercaseNoneTransform.name]: lowercaseNoneTransform,
      },
    },
    source,
    platforms: {
      ...(backwardsCompatible ? legacyPlatforms : {}),
      js: {
        transformGroup: transformGroup,
        transforms: ['name/camel', 'value/lowercase-none'],
        buildPath,
        files: [
          {
            destination: 'variables.cjs',
            format: 'javascript/module-flat',
          },
          {
            destination: 'variables.mjs',
            format: 'javascript/es6',
          },
        ],
      },
      tokenTree: {
        transformGroup: transformGroup,
        transforms: ['name/camel', 'value/lowercase-none'],
        buildPath,
        files: [
          {
            format: 'javascript/module',
            destination: 'tokens.cjs',
          },
        ],
      },
      json: {
        transformGroup: transformGroup,
        transforms: ['name/camel', 'value/lowercase-none'],
        buildPath,
        files: [
          {
            destination: 'resolved.tokens.json',
            format: 'json',
          },
          {
            destination: 'tokens.json',
            format: 'json/dtcg',
            options: {
              outputReferences: true,
              stripMeta: { keep: ['$value', '$type', '$description', '$deprecated', '$extensions'], usesDtcg: true },
            },
          },
          {
            destination: 'list.json',
            format: 'json/list',
          },
          {
            destination: 'variables.json',
            format: 'json/flat',
          },
        ],
      },
      css: {
        transformGroup: transformGroup,
        transforms: ['name/kebab', 'value/lowercase-none'],
        buildPath,
        files: [
          {
            destination: 'theme.css',
            format: 'css/variables',
            options: {
              selector: `.${themeName}`,
              outputReferences: true,
            },
          },
          {
            destination: 'variables.css',
            format: 'css/variables',
            options: {
              selector: `:root`,
              outputReferences: true,
            },
          },
        ],
      },
      scss: {
        transformGroup: transformGroup,
        transforms: ['name/kebab', 'value/lowercase-none'],
        buildPath,
        files: [
          {
            destination: '_variables.scss',
            format: 'scss/variables',
            options: {
              outputReferences: true,
              themeable: true,
            },
          },
        ],
      },
      'scss-theme-mixin': {
        transformGroup: transformGroup,
        transforms: ['name/kebab', 'value/lowercase-none'],
        buildPath,
        files: [
          {
            destination: '_mixin.scss',
            format: 'css/variables',
            options: {
              selector: `@mixin ${themeName}`,
              outputReferences: true,
            },
          },
        ],
      },
      less: {
        transformGroup: transformGroup,
        transforms: ['name/kebab', 'value/lowercase-none'],
        buildPath,
        files: [
          {
            destination: 'variables.less',
            format: 'less/variables',
            options: {
              outputReferences: true,
            },
          },
        ],
      },
      typescript: {
        transforms: ['name/camel', 'value/lowercase-none'],
        transformGroup: 'js',
        buildPath,
        files: [
          {
            format: 'typescript/es6-declarations',
            destination: 'variables.d.ts',
          },
          {
            format: 'typescript/module-declarations',
            destination: 'tokens.d.ts',
          },
        ],
      },
    },
  };
};

/**
 * Token sets that are optional overrides on top of the default theme, and must not end up in it:
 * - "color-scheme-*" (e.g. "color-scheme-dark/common")
 * - "presets/*" (e.g. "presets/color-scheme/dark/common", "presets/viewport/large/common/basis")
 */
const isOptionalTokenSet = (key) => key.startsWith('color-scheme-') || key.startsWith('presets/');

/**
 * Token sets that belong to the dark color scheme:
 * - "color-scheme-dark/*" (e.g. "color-scheme-dark/common")
 * - "presets/color-scheme/dark/*" (e.g. "presets/color-scheme/dark/common")
 */
const isColorSchemeDarkTokenSet = (key) =>
  key.startsWith('color-scheme-dark/') || key.startsWith('presets/color-scheme/dark/');

/**
 * Style Dictionary preprocessor to remove all optional token sets: those that start with "color-scheme-" or "presets/".
 * This is used to create a default color scheme configuration.
 *
 * Register with:
 * ```js
 * StyleDictionary.registerPreprocessor(colorSchemeDefaultPreprocessor);
 * ```
 *
 * @param {DesignTokens} dictionary
 * @returns {DesignTokens} dictionary
 */
const colorSchemeDefaultPreprocessor = {
  name: 'color-scheme-default',
  preprocessor(dictionary) {
    const clonedDictionary = structuredClone(dictionary);

    Object.keys(clonedDictionary).forEach((key) => {
      if (isOptionalTokenSet(key)) {
        /* eslint-disable-next-line @typescript-eslint/no-dynamic-delete */
        delete clonedDictionary[key];
      }
    });

    return clonedDictionary;
  },
};

/**
 * Style Dictionary preprocessor to include only tokens that belong to the dark color scheme token sets:
 * "color-scheme-dark/*" or "presets/color-scheme/dark/*".
 * This is used to create a dark color scheme configuration.
 *
 * Register with:
 * ```js
 * StyleDictionary.registerPreprocessor(colorSchemeDarkPreprocessor);
 * ```
 *
 * @param {DesignTokens} dictionary
 * @returns {DesignTokens} dictionary
 */
const colorSchemeDarkPreprocessor = {
  name: 'color-scheme-dark',
  preprocessor(dictionary) {
    const clonedDictionary = structuredClone(dictionary);

    Object.keys(clonedDictionary).forEach((key) => {
      if (!isColorSchemeDarkTokenSet(key)) {
        /* eslint-disable-next-line @typescript-eslint/no-dynamic-delete */
        delete clonedDictionary[key];
      }
    });

    return clonedDictionary;
  },
};

/**
 * In Figma, `none` values are written as `None`, because Tokens Studio does
 * not properly turn it into a string in the design tokens documentation.
 * This transform normalizes the value to lowercase `none` (which also passes
 * stylelint's `value-keyword-case` rule).
 */
const lowercaseNoneTransform = {
  name: 'value/lowercase-none',
  type: 'value',
  filter: (token) => {
    const value = token.$value || token.value;
    return typeof value === 'string' && /^none$/i.test(value);
  },
  transform: (token) => String(token.$value || token.value).toLowerCase(),
};

export { createConfig, colorSchemeDefaultPreprocessor, colorSchemeDarkPreprocessor, lowercaseNoneTransform };
