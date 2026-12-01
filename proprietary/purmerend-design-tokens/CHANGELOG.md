# @nl-design-system-community/purmerend-design-tokens

## 2.0.0

### Major Changes

- f5c52f9: `dist/tokens.json` now contains JSON in the Design Tokens JSON format, containing the original design tokens references in `$value`.
  
  Previously every `$value` contained the resolved value. This information is now available in `dist/resolved.tokens.json`.

## 1.2.3

### Patch Changes

- 85440d4: Use thicker underline for links on hover, and move underline slightly away from text.
- f3c66b7: Fix contrast for error borders.
- 1f57b39: Make Fieldset legends bold for Purmerend and Basis thema.
- 0bb561e: Use `dashed` instead of `dotted` focus ring, because it adheres to WCAG more reliable. Some browsers render circular dots, in that case the 4px outline-width is not sufficient to achieve the minimum focus ring area.

## 1.2.2

### Patch Changes

- 6ab8879: Include font files for bold Cantarell in Purmerend theme.

## 1.2.1

### Patch Changes

- 2ff842e: Fix contrast issues for Purmerend theme.

## 1.2.0

### Minor Changes

- ff46c89: Add Listbox tokens to Purmerend theme.
- 9ac3795: Add new color scales for light mode and dark mode.

## 1.1.3

### Patch Changes

- e57282b: Convert percentages to unitless line-height values in the theme output.

## 1.1.2

### Patch Changes

- 58ea5ac: Improve styling for pressed link buttons, focus ring and form field labels.

## 1.1.1

### Patch Changes

- 0585a93: Fix color contrast issues in Purmerend theme.

## 1.1.0

### Minor Changes

- 804ca4e: add font-family

## 1.0.0

### Major Changes

- adafe80: Add theme for Purmerend.
