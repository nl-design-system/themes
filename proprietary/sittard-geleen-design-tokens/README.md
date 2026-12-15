# NL Design System thema voor gemeente Sittard-Geleen

## Roobert font (alleen voor Sittard-Geleen)

Het thema gebruikt het lettertype Roobert. Laad de fonts met:

```html
<link
  rel="stylesheet"
  href="https://unpkg.com/@nl-design-system-community/sittard-geleen-design-tokens/dist/sittard-geleen-nl-font.css"
/>
```

Of via npm:

```js
import "@nl-design-system-community/sittard-geleen-design-tokens/dist/sittard-geleen-nl-font.css";
```

> **Let op:** dit bestand is alleen bedoeld voor Sittard-Geleen.
>
> - De fontbestanden zitten niet in dit package, maar worden geladen vanaf de website van sittard-geleen.nl.
> - Dit werkt niet meer als sittard-geleen.nl het WordPress-thema of de paden naar de fonts aanpast.
> - Browsers laden de fonts op een ander domein alleen als sittard-geleen.nl een `Access-Control-Allow-Origin`-header meestuurt voor de fontbestanden.
> - Roobert is een betaald lettertype. Gebruik valt alleen onder de licentie van Sittard-Geleen.
