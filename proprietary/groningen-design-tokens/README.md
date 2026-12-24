# NL Design System design tokens Gemeente Groningen

These tokens have been obtained by adding gemeente Groningen tokens to the NL Design System startthema library.
[The NL Design System bibliotheek gemeente Groningen](https://www.figma.com/design/5NLJVsVgqJ4Fcos6eDEKLn/NL-Design-System---Bibliotheek---Gemeente-Groningen?node-id=197-664&p=f&t=Efx0oFZKX3RUX7Aa-0)
[The NL Design System ToDo bibliotheek gemeente Groningen](https://www.figma.com/design/nncQk7kdiJh4Dh9fDfWwmp/NL-Design-System---ToDo-Bibliotheek---Gemeente-Groningen?node-id=0-1&p=f&t=DhSNORCHY8QifSGr-0)

This groningen-thema complies with the municipalities' branding.

## Open Formulieren

Open Formulieren gebruikt een apart themabestand met de klasse `openforms-theme`. Daarin zitten ook de extra stijlen voor Open Formulieren 4.0 met de nieuwe renderer. Laad alleen dit bestand en vul `openforms-theme` in als klassenaam van het thema:

```html
<link
  rel="stylesheet"
  href="https://unpkg.com/@nl-design-system-unstable/groningen-design-tokens/dist/open-forms/theme.css"
/>
```

## GPP Woo

GPP Woo gebruikt een apart themabestand met de klasse `gpp-woo-theme`. Daarin zitten ook de extra stijlen voor GPP Woo en het Roboto-lettertype. Laad alleen dit bestand en zet `gpp-woo-theme` op de `body`:

```html
<link
  rel="stylesheet"
  href="https://unpkg.com/@nl-design-system-unstable/groningen-design-tokens/dist/gpp-woo/theme.css"
/>
```

### Content Security Policy

Staat de Content Security Policy (CSP) van je omgeving geen externe stylesheets toe? Dan werkt de link naar `unpkg.com` hierboven niet. Zet `theme.css` in dat geval op je eigen domein en gebruik die URL.

Het Roboto-lettertype komt van Google Fonts. Sta daarvoor dit domein toe in `font-src`:

```text
font-src 'self' https://fonts.gstatic.com;
```

## Roboto font

Laad het Roboto-lettertype van Google Fonts met `dist/font.css`:

```html
<link rel="stylesheet" href="https://unpkg.com/@nl-design-system-unstable/groningen-design-tokens/dist/font.css" />
```
