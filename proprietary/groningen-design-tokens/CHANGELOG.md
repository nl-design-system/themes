# @nl-design-system-unstable/groningen-design-tokens

## 9.0.0

### Major Changes

- 9db4fe7: Conform changelog 25.0.0 zijn de volgende wijzigingen gemaakt:
  
  **Common token fonts**
  
  Font family uitgebreid met basis.text.font-family.primary en basis.text.font-family.secondary
  
  Het token basis.text.font-family.default toegevoegd aangemerkt als deprecated
  
  Font weight uitgebreid met basis.text.font-weight.normal
  
  Het token basis.text.font-weight.medium hernoemd naar basis.text.font-weight.semi-bold
  
  Het token basis.text.font-weight.default toegevoegd en aangemerkt als deprecated
  
  Voor de font sizes is nu een min en max variant toegevoegd, voor het meeschalen op verschillende beeldschermgroottes:
  
  - `basis.text.font-size.min.sm`
  - `basis.text.font-size.min.md`
  - `basis.text.font-size.min.lg`
  - `basis.text.font-size.min.xl`
  - `basis.text.font-size.min.2xl`
  - `basis.text.font-size.min.3xl`
  - `basis.text.font-size.min.4xl`
  - `basis.text.font-size.max.sm`
  - `basis.text.font-size.max.md`
  - `basis.text.font-size.max.lg`
  - `basis.text.font-size.max.xl`
  - `basis.text.font-size.max.2xl`
  - `basis.text.font-size.max.3xl`
  - `basis.text.font-size.max.4xl`
  
  Hierbij volgt 'font.size', dezelfde waarden als 'font.size.min'
  
  'Font.size.max'-tokens baseren zich op een rekensom van: {basis.text.font-size.min.WAARDE} * 1.25.
  
  Er is voor gekozen de door NL Design System kernteam voorgestelde rekensom in eerste instantie aan te houden
  
  Rekensom in description toegevoegd
  
  **Common tokens size**
  
  Voor space (inline, block, text, column en row), icon size en size in de common tokens zijn ook min en max varianten toegevoegd, voor het meeschalen op verschillende beeldschermgroottes:
  
  - `basis.size.min.5xs`
  - `basis.size.min.4xs`
  - `basis.size.min.3xs`
  - `basis.size.min.2xs`
  - `basis.size.min.xs`
  - `basis.size.min.sm`
  - `basis.size.min.md`
  - `basis.size.min.lg`
  - `basis.size.min.xl`
  - `basis.size.min.2xl`
  - `basis.size.max.5xs`
  - `basis.size.max.4xs`
  - `basis.size.max.3xs`
  - `basis.size.max.2xs`
  - `basis.size.max.xs`
  - `basis.size.max.sm`
  - `basis.size.max.md`
  - `basis.size.max.lg`
  - `basis.size.max.xl`
  - `basis.size.max.2xl`
  - `basis.icon-size.min.5xs`
  - `basis.icon-size.min.4xs`
  - `basis.icon-size.min.3xs`
  - `basis.icon-size.min.2xs`
  - `basis.icon-size.min.xs`
  - `basis.icon-size.min.sm`
  - `basis.icon-size.min.md`
  - `basis.icon-size.min.lg`
  - `basis.icon-size.min.xl`
  - `basis.icon-size.min.2xl`
  - `basis.icon-size.max.5xs`
  - `basis.icon-size.max.4xs`
  - `basis.icon-size.max.3xs`
  - `basis.icon-size.max.2xs`
  - `basis.icon-size.max.xs`
  - `basis.icon-size.max.sm`
  - `basis.icon-size.max.md`
  - `basis.icon-size.max.lg`
  - `basis.icon-size.max.xl`
  - `basis.icon-size.max.2xl`
  
  Hierbij volgt de standaard waarde, dezelfde waarde als 'size.min'. Bijvoorbeeld: basis.space.inline.2xs is qua waarde gelijk aan {basis.space.inline.min.2xs}
  
  'Size.max'-tokens baseren zich op een rekensom
  
  Voor space en size baseren max-tokens zich op een rekensom van {basis.space.space-type.max.WAARDE} *1.25
  
  Voor icon size baseert deze zich op {basis.space.space-type.max.WAARDE} * {basis.text.line-height.WAARDE}
  
  Er is voor gekozen de door NL Design System kernteam voorgestelde rekensom in eerste instantie aan te houden.
  
  Rekensom in description toegevoegd
  
  **Pre-sets**
  
  Preset voor Viewpoint large toegevoegd met bijbehorende tokens
  
  Preset voor Information dense toegevoegd met bijbehorende tokens
  
  Preset dark modus aangepast, zodat deze in lijn is met bovenstaande presets

### Patch Changes

- d88a611: De Open Formulieren CSS-extensie (`openforms.scss`) wordt niet meer geïmporteerd in `gpp-woo.scss`.

## 8.1.0

### Minor Changes

- 117fb92: Twee custom styling bestanden toegevoegd met aanvullende styling voor OpenFormulieren en voor GPP-Woo.

## 8.0.0

### Major Changes

- f5c52f9: `dist/tokens.json` now contains JSON in the Design Tokens JSON format, containing the original design tokens references in `$value`.
  
  Previously every `$value` contained the resolved value. This information is now available in `dist/resolved.tokens.json`.

## 7.1.0

### Minor Changes

- 5301817: Conform changelog 24.1.0 het component Document toegevoegd, met bijbehorende design tokens.

## 7.0.0

### Major Changes

- d4071cc: Token utrecht.icon.color is verwijderd uit Icon component.

## 6.0.0

### Major Changes

- 5c6b61b: Conform changelog NL Design System het candidate component 'Form Field Description' toegevoegd.
  De huidige components/form-field-description, hernoemd naar components/form-field-description/utrecht.
  De tokenset components/form-field-description/nl toegevoegd, met bijbehorende design tokens.
- b5c833c: Conform changelog NL Design System het candidate component 'Form Field Error Message' toegevoegd.
  De huidige components/form-field-error-message hernoemd naar components/form-field-error-message/utrecht.
  De nieuwe tokenset components/form-field-error-message/nl toegevoegd, met bijbehorende design tokens.

### Minor Changes

- 98ff9c3: Wijzigingen in verschillende niveaus gemaakt in de grijstinten van de gemeente Groningen stijling. Werkt door op verschillende componenten, zoals checkbox en radio button.
  
  In de brand tokens de kleur 'mid' verplaatst naar tussen 'grey.border' en 'grey.background', zodat deze ook qua kleurverloop visueel klopt.
  
  In commmon tokens de waarde van color.document aangepast van basis.color.default.color-subtle naar basis.color.default.color-default, zodat deze kleur doorwerkt in de componenten en beter aan de contrasteisen voldoet
  
  In de common tokens de vaste waardes van verschillende inverse tokens aangepast van het startthema.
  We hebben gekeken welke van de vijf grijswaarden van Groningen hier het beste op aansluiten, om zo voor deze onderdelen een vergelijkbare ervaring te creëren.
  
  De waarde van disabledcolor verandert van 'basis.color.disabled.color-subtle' naar 'basis.color.disabled.color-document'
- 4db805d: Conform changelog 23.3.0 het component Customizable Text Input toegevoegd. Het component gebruikt alleen tokens van de Text Input.
  Vanwege dit nieuwe component wel een nieuw design token toegevoegd aan Text Input.
  
  Design Token 'utrecht.textbox.icon.size' toegevoegd met de waarde {basis.size.icon.md}

### Patch Changes

- 410008c: Verschillende wijzigingen in de kleuren van het nl-button component.
  
  Alle varianten van de disabled nl-button zijn nu gelijk.
  Deze hebben voor de background de waarde basis.color.disabled.bg-default
  Deze hebben voor de border de waarde basis.color.disabled.color-subtle
  Deze hebben voor de color (tekst) de waarde basis.color.disabled.color-subtle
  
  De default button is qua kleuropbouw gelijkgetrokken met de primary button.
  
  De pressed active en hover states zijn nu inverse van de niet-pressed versie.
- 0082d8a: De default Note aangepast, zodat deze overeenkomt met de info variant van de Note.
  Dit omdat er meerdere grijze vlakken in de Groningen huisstijl voorkomen, wat ervoor zorgt dat de Note niet opvalt.
  
  Background color gewijzigd van 'basis.color.accent-1.bg-document' naar 'basis.color.info.bg-default'
  Border color gewijzigd van 'transparent' naar 'basis.color.info.border-default'
  Color gewijzigd van ´basis.color.default.color-document´ naar ´basis.color.info.color-document´
- 6a98787: De figma bibliotheek nagelopen en enige waardes van design tokens aangepast. Om deze te laten aansluiten bij de huisstijl en componenten met meerdere varianten meer gelijk te trekken.
  
  Voor het component Password Input de invalid.hover.border.color aangepast van 'basis.color.negative.border-hover' naar 'basis.form-control.invalid.border-color'
  
  Voor het component Switch de form.toggle.accent.color aangepast van 'basis.color.default-inverse.bg-default' naar 'basis.color.default.color-subtle'
  De checked.accent.color aangepast van 'basis.color.positive-inverse.bg-default' naar 'basis.color.accent-1.color-default'
  De disabled.border.color aangepast van 'basis.color.transparent' naar 'basis.color.disabled.border-default'
  
  Voor het component Tab (van Den Haag) de selected.color aangepast van 'basis.color.default.color-document' naar 'basis.color.accent-1.color-default'
  De tab.indicator.border.color aangepast van 'basis.color.default.border-active' naar 'basis.color.accent-1.color-default'

## 5.1.0

### Minor Changes

- 89c00cf: Veranderingen conform changelog versie NL Design System 15.0.0 doorgevoerd
  
  ### Icon-button component van Den Haag toegevoegd
  components/icon-button hernoemd naar components/icon-button/amsterdam
  components/icon-button/den-haag toegevoegd, met bijbehorende design tokens
  
  ### Side navigation tokens Den Haag toegevoegd en aangepast
  Oude side navigation van bibliotheek vervangen door figma weergave starthema bibliotheek en met bijbehorende design tokens
  Kleur expand-separator van 'basis.color.default.border-subte' naar 'transparent' gewijzigd

## 5.0.0

### Major Changes

- 1bb8eed: Conform changelog NL Design System 21.0.0 ToDo component icon-only-button en bijbehorende design tokens verwijderd.
- d1f0168: Conform changelog NL Design System bij het component Modal Dialog bijgewerkt.
  
  Het component is als geheel hernoemd van 'ams-dialog' naar 'ams.modal-dialog'
  
  Token ams.dialog.gap is verwijderd
  Token ams.dialog.header.gap is verwijderd
  
  Token ams.modal-dialog.header.column-gap is toegevoegd, met waarde {basis.space.column.xl}
  Token ams.modal-dialog.header.row-gap is toegevoegd, met waarde {basis.space.row.sm}
  Token ams.modal-dialog.body.min-block-size is toegevoegd, met waarde {basis.pointer-target.min-block-size}
  Token ams.modal-dialog.body.medium.padding-block is toegevoegd, met waarde {basis.space.none}
  
  En bij dit component is voor de tokens nieuwe documentatie toegevoegd of verwijderd in Figma, waar van toepassing.

### Minor Changes

- 191be9e: Voor de icon-button van Amsterdam de waarde van ams.icon-button.inverse.background-color gewijzigd van transparent naar {basis.color.transparent}.
- 0238023: Conform changelog NL Design System de todo tokens van het text input component van Utrecht hernoemd naar utrecht.
  
  De todo.textbox.hover.background-color hernoemd naar utrecht.textbox.hover.background-color
  De todo.textbox.hover.border-color hernoemd naar utrecht.textbox.hover.border-color
  De todo.textbox.hover.color hernoemd naar utrecht.textbox.hover.color
  
  Daarnaast had dit ook invloed op de alfabetische volgorde van de tokens. De hover tokens zijn nu ook voor de 'invalid' tokens geplaatst.
- 3b220da: Diverse tokens van het Utrecht 'accordion' component hernoemd. Deze tokens hadden eerst de naam 'todo', omdat ze niet in code beschikbaar waren, maar zijn nu wel beschikbaar in code.
  
  Token todo.accordion.button.font-family gewijzigd naar utrecht.accordion.button.font-family
  Token todo.accordion.button.font-size gewijzigd naar utrecht.accordion.button.font-size
  Token todo.accordion.button.font-weight gewijzigd naar utrecht.accordion.button.font-weight
  Token todo.accordion.button.line-height gewijzigd naar utrecht.accordion.button.line-height
- c830b11: Conform changelog 18.2.0 'todo' tokens van de checkbox van Utrecht hernoemd naar 'utrecht', omdat deze nu beschikbaar zijn in code.
  
  De todo.checkbox.checked.active.background-color gewijzigd naar utrecht.checkbox.checked.active.background-color
  De todo.checkbox.checked.active.border-color gewijzigd naar utrecht.checkbox.checked.active.border-color
  De todo.checkbox.checked.active.border-width gewijzigd naar utrecht.checkbox.checked.active.border-width
  De todo.checkbox.checked.active.color gewijzigd naar utrecht.checkbox.checked.active.color
  De todo.checkbox.checked.hover.background-color gewijzigd naar utrecht.checkbox.checked.hover.background-color
  De todo.checkbox.checked.hover.border-color gewijzigd naar utrecht.checkbox.checked.hover.border-color
  De todo.checkbox.checked.hover.border-width gewijzigd naar utrecht.checkbox.checked.hover.border-width
  De todo.checkbox.checked.hover.color gewijzigd naar utrecht.checkbox.checked.hover.color
  De todo.checkbox.indeterminate.active.background-color gewijzigd naar utrecht.checkbox.indeterminate.active.background-color
  De todo.checkbox.indeterminate.active.border-color gewijzigd naar utrecht.checkbox.indeterminate.active.border-color
  De todo.checkbox.indeterminate.active.border-width gewijzigd naar utrecht.checkbox.indeterminate.active.border-width
  De todo.checkbox.indeterminate.active.color gewijzigd naar utrecht.checkbox.indeterminate.active.color
  De todo.checkbox.indeterminate.hover.background-color gewijzigd naar utrecht todo.checkbox.indeterminate.hover.background-color
  De todo.checkbox.indeterminate.hover.border-color gewijzigd naar utrecht.checkbox.indeterminate.hover.border-color
  De todo.checkbox.indeterminate.hover.border-width gewijzigd naar utrecht.checkbox.indeterminate.hover.border-width
  De todo.checkbox.indeterminate.hover.border-width gewijzigd naar utrecht.checkbox.indeterminate.hover.border-width
  De todo.checkbox.indeterminate.hover.color gewijzigd naar utrecht.checkbox.indeterminate.hover.color
  
  Hierbij blijven de todo tokens voor de varianten checked.disabled en checked.focus-visible bestaan.
- 79052ea: Conform changelog NL Design System de todo tokens van het text area component van Utrecht hernoemd naar utrecht.
  
  De todo.textarea.hover.background-color hernoemd naar utrecht.textarea.hover.background-color
  De todo.textarea.hover.border-color hernoemd naar utrecht.textarea.hover.border-color
  De todo.textarea.hover.color hernoemd naar utrecht.textarea.hover.color
  
  Daarnaast had dit ook invloed op de alfabetische volgorde van de tokens. De hover tokens zijn nu ook voor de 'invalid' tokens geplaatst.
- 46fb812: Conform changelog NL Design System bij het component Form Field Label is een design token verwijderd en bij het component Form Field een design token toegevoegd.
  
  utrecht.form-label.margin-block-end is verwijderd
  utrecht.form-field.label.margin-block-end is toegevoegd
  
  Op de componenten Checkbox Group en Radio Group zijn in de labels de utrecht.form-field.label.margin-block-end toegepast (met waarde {basis.space.block.lg}).
  En bij deze componenten is de nieuwe documentatie toegevoegd of verwijderd in Figma, waar van toepassing.

## 4.0.0

### Major Changes

- ddd62fd: ## Card as link in ToDo bibliotheek toegevoegd conform changelog 17.0.0
  Naam component 'card' van Amsterdam gewijzigd naar 'card-as-link'
  Component en bijbehorende design tokens van 'case-card' verwijderd
  Component 'card-as-link/todo' met bijbehorende tokens, zoals gedefinieerd in changelog 17.0.0, toegevoegd aan tokensset. Hierbij de oude tokens direct vervangen.
  
  ## Afwijkingen standaard tokens zoals gedefinieerd in 17.0.0
  Waarde van '{todo.card-as-link.heading.color}' gewijzigd van {basis.color.default.color-document} naar {basis.color.action-1.color-default}
  Waarde van '{todo.card-as-link.case.border-color}' ,'{todo.card-as-link.case.archived.border-color}', '{todo.card-as-link.plan.border-color}' en '{todo.card-as-link.plan.archived.border-color}' gewijzigd van '{basis.color.transparent}' naar '{{todo.card-as-link.border-color}'
  Waarde van '{todo.card-as-link.plan.border-width}' gewijzigd van '{basis.border-width.lg}' naar '{basis.border-width.md}'
- e48917d: ## Hernoemen van component spotlight naar note, conform changelog 18.0.0.
  Component '{utrecht.spotlight-section}' hernoemd naar '{utrecht.note}'
  Variant 'ok' hernoemd naar 'success'
  
  ## Aanvullende wijzigingen kleuren voor note
  Waarde '{background-color}' voor '{Note}' gewijzigd van '{basis.color.default.bg-default}' naar '{basis.color.accent-1.bg-document}'
  Waarde '{border-color}' voor '{Note}' gewijzigd van '{basis.color.default.border-default}' naar 'transparent'

### Patch Changes

- a00ca8b: ### De values van de tokens voor utrecht page number navigation aangepast.
  Alle wijzigingen zijn hier voor de current page number. Dit omdat de huidige variant een witte cirkel had die niet te zien was op onze doorgaans witte achtergrond.
  
  Property value is gewijzigd van '{basis.color.default.bg-active}' naar '{basis.color.action-2.color-default}' in de background-color van de current state.
  Property value is gewijzigd van '{basis.color.transparent}' naar '{basis.color.action-2.color-default}' in de border-color van de current state.
  Property value is gewijzigd van '{basis.color.default.color-document}' naar '{basis.color.default.bg-document}' in de color van de current state.

## 3.3.1

### Patch Changes

- e0cab1a: Republish package with dist folder (the previous release omitted it due to a change in pnpm behavior)

## 3.3.0

### Minor Changes

- 4fe4561: Extra lettertype toegevoegd als fallback-font.

## 3.2.0

### Minor Changes

- 5018770: - Styling: button color positive
  Automatische kleurwaardes van positive button aangepast
  - Styling: color changes components
    Kleuren van componenten aangepast en tweede heading kleur toegevoegd van
    common tokens
  - Hygiene: link component
    Link was gekoppeld aan groningen cta brand token, niet aan een common
    token. Deze nu dus aangepast aan een bestaande common token.
  - Styling: headings
    Extra tekst font toegevoegd, naam van de bold versie aangepast naar
    medium (nu hebben we default, medium en bold). Kleur aangepast van de
    heading 5 en groottes aangepast conform huisstijl (32-24-20-18-16)
  - Hygiene: brand tokens
    Wat hygiëne toegepast op de brand tokens. We beginnen altijd met donkere kleur eerst, dan achtergrond kleur. Deze qua volgorde aangepast.
    Ook grijswaardes qua volgorde naar boven gebracht. Net als complementaire kleuren aan de blauwe basis. Deze stond eerst helemaal onderaan.

## 3.1.0

### Minor Changes

- ce9920c: Conform NL Design System Figma changelog 14.4.0, zie: https://nldesignsystem.nl/handboek/designer/figma-changelog/#1440

## 3.0.0

### Major Changes

- 57b0358: Conform NL Design System Figma changelog 14.3.0, zie: https://nldesignsystem.nl/handboek/designer/figma-changelog/#1210

## 2.0.0

### Major Changes

- 0cc7b20: Vervangen van design tokens met nieuwe bibliotheek.
  Conform NL Design System Figma changelog 12.1.0, zie: https://nldesignsystem.nl/handboek/designer/figma-changelog/#1210

## 1.0.2

### Patch Changes

- 36e6472: Waardes van focus tokens aangepast.

## 1.0.1

### Patch Changes

- 68180b6: Aanpassingen aan de `color`, `font-size` en `font-weight` van Heading componenten.

## 1.0.0

### Minor Changes

- c5299b0: Use new standard design tokens package filenames:

  - `_mixin.scss`: SCSS file with a mixin that adds all CSS variables `@mixin voorbeeld-theme { /* ... */ }`.
  - `_variables.scss`: SCSS file with SCSS variables, for example: `$my-color-token: #ABCDEF !default;`.
  - `list.json`: JSON with array of all tokens. The `path`, `$value`, `$type` and `$extensions` properties are supported, all non-standard properties may be removed without prior notice.
  - `theme.css`: CSS file with all CSS properties in a class name: `.my-theme { /* ... */ }`.
  - `tokens.cjs`: CommonJS exports with the same data as `tokens.json`.
  - `tokens.d.ts`: TypeScript declaration for `tokens.mjs` and `tokens.json`.
  - `tokens.json`: JSON file with the design tokens tree.
  - `variables.cjs`: CommonJS file that exports every design token as camel cased property: `module.exports = { "myColorToken": "#ABCDEF" };`.
  - `variables.css`: CSS file with all tokens as CSS variable on the `:root` selector.
  - `variables.d.ts`: TypeScript declaration for `variables.mjs`.
  - `variables.less`: LESS stylesheet with all design tokens as variable: `@my-color-token: #ABCDEF;`.
  - `variables.mjs`: ES Module with akk design tokens exported as `const`: `export const myColorToken = "#ABCDEF";`.

  The following files are now deprecated, and here are their migration steps:

  - `index.js`: switch to `variables.mjs`.
  - `index.json`: switch to `list.json`.
  - `index.less`: switch to `variables.json`.
  - `index.scss`: switch to `_variables.scss`.

  Also: `tokens.json` no longer contains the Style Dictionary CTI values in `attributes`. Only `$extensions`, `$type` and `$value` are supported from now on. The other properties may be removed without prior notice, such as: `filePath`, `isSource`, `original`, `name`, `attributes` and `path`.
