---
"@nl-design-system-unstable/basis-design-tokens": minor
---

Fluid design tokens toegevoegd. Een fluid token schaalt tussen de `min`- en `max`-token, op basis van de breedte van de viewport.

Gebruik de CSS classes uit `dist/index.css`:

```html
<html class="example-theme basis-design-tokens basis-design-tokens--fluid"></html>
```

Of gebruik de Sass mixins uit `src/_mixin.scss`:

```scss
@use "@nl-design-system-unstable/basis-design-tokens/src/mixin" as *;

.example-theme--fluid {
  @include basis-design-tokens-fluid;
}
```

Er zijn losse classes en mixins voor `space`, `text` (font-size) en `size` (inclusief icon-size).

De volgende Basis-tokens zijn toegevoegd aan de definitie:

- `basis.text.font-size.min.*` en `basis.text.font-size.max.*`
- `basis.size.min.*` en `basis.size.max.*`
- `basis.size.icon.min.*` en `basis.size.icon.max.*`
