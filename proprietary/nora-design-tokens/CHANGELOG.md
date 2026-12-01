# @nl-design-system-community/nora-design-tokens

## 2.0.0

### Major Changes

- f5c52f9: `dist/tokens.json` now contains JSON in the Design Tokens JSON format, containing the original design tokens references in `$value`.
  
  Previously every `$value` contained the resolved value. This information is now available in `dist/resolved.tokens.json`.

## 1.7.2

### Patch Changes

- 35797a7: Verwijder `src/index.scss` in nieuwe stijl themes. Dit bestand was al onbruikbaar gezien het niet-bestaande bestanden importeerde.

## 1.7.1

### Patch Changes

- 8e5c0c7: `navigation` hernoemd naar `side-column` in token set voor `nora-page-section`

## 1.7.0

### Minor Changes

- 135f1fe: Tokens toegevoegd voor `nora-page-content`
- e132c6d: Tokens toegevoegd voor `nora-avatar`, `nora-data-summary`, `nora-label-link` en `nora-information-panel`
- a63d27f: `nora-figure` tokens update en refactoring
- f0af991: `nora-page-layout` hernoemd naar `nora-page-body`

## 1.6.1

### Patch Changes

- dca7d23: Volgorde van Sass Variables is aangepast

## 1.6.0

### Minor Changes

- 48bc494: Tokens toegevoegd voor: `utrecht-ordered-list`, `nora-figure` en `utrecht-table`
- 0c8c8ab: De `tokens-studio` transforms worden nu toegepast. Hiedoor worden composite tokens goed omgezet naar variabelen.

## 1.5.0

### Minor Changes

- 4d0efbd: Tokens toegevoegd en geupdate voor: `utrecht-unordered-list`, `utrecht-paragraph-small-print` en `utrecht-link`

## 1.4.0

### Minor Changes

- bccc931: \* Add tokens for `nora-link-overview`
  - Add tokens for `nora-anchor-navigation`

## 1.3.0

### Minor Changes

- 87f7424: \* feat: add tokens for nora-footer component
  - feat: make article section scale down nicely to 992px
- 3c646a7: feat: set underline tokens to none
  feat: change utrecht-heading tokens
  feat: add nora-page-layout tokens
  feat: add nora-page-section tokens
  feat: add large-vw tokens to separate files
  fix: change link in index.scss

## 1.2.0

### Minor Changes

- 9288cb6: Remove small-vw from tokens

## 1.1.0

### Minor Changes

- ee007fc: Refactor tokens for space, size and line-height.
  Change values for font-family and font-weight tokens.

## 1.0.0

### Major Changes

- fffc22c: create nora theme
