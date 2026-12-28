# Design Tokens for Basic Layer

## File format

The tokens have been stored in a JSON file that follows the [Style Dictionary 3.0](https://amzn.github.io/style-dictionary/) format.

## Fluid design tokens

A fluid design token scales between its `min` and `max` token, based on the inline size of the viewport. For example, `basis.space.block.md` scales between `basis.space.block.min.md` and `basis.space.block.max.md`.

The following categories are available:

| Class                              | Mixin                             | Tokens                                                |
| ---------------------------------- | --------------------------------- | ----------------------------------------------------- |
| `basis-design-tokens--fluid-space` | `basis-design-tokens-fluid-space` | `basis.space.{inline,block,column,row}.{2xs…6xl}`     |
| `basis-design-tokens--fluid-text`  | `basis-design-tokens-fluid-text`  | `basis.text.font-size.{sm…4xl}`                       |
| `basis-design-tokens--fluid-size`  | `basis-design-tokens-fluid-size`  | `basis.size.{5xs…2xl}` and `basis.size.icon.{sm…4xl}` |
| `basis-design-tokens--fluid`       | `basis-design-tokens-fluid`       | All of the above                                      |

Only use a category when your theme defines the `min` and `max` tokens for it. When a `min` or `max` token is missing, the token for that size becomes invalid.

### Using the CSS classes

Load `dist/index.css` and add the classes next to your theme class:

```html
<html class="example-theme basis-design-tokens basis-design-tokens--fluid"></html>
```

### Using the Sass mixins

Include a mixin in your own theme selector:

```scss
@use "@nl-design-system-unstable/basis-design-tokens/src/mixin" as *;

.example-theme--fluid {
  @include basis-design-tokens-fluid;
}
```

### Configuring the viewport range

Below `--basis-fluid-min-inline-size` (default `320px`) the tokens use their `min` value. Above `--basis-fluid-max-inline-size` (default `1280px`) they use their `max` value.

```css
.example-theme {
  --basis-fluid-min-inline-size: 360px;
  --basis-fluid-max-inline-size: 1440px;
}
```
