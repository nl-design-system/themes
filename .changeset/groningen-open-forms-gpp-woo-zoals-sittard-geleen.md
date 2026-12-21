---
"@nl-design-system-unstable/groningen-design-tokens": minor
---

Open Formulieren en GPP Woo werken nu op dezelfde manier als in het thema van Sittard-Geleen.

- Open Formulieren: gebruik `dist/open-forms/theme.css` met de klassenaam `openforms-theme`. De extra stijlen voor Open Formulieren zitten in dat bestand. `dist/openforms.css` bestaat niet meer.
- GPP Woo: gebruik `dist/gpp-woo/theme.css` met de klassenaam `gpp-woo-theme`. De extra stijlen voor GPP Woo en het Roboto-lettertype zitten in dat bestand. `dist/gpp-woo.css` bestaat niet meer.
- Het Roboto-lettertype van Google Fonts staat in `dist/font.css`. Het gebruikt `@font-face` in plaats van een `@import`, zodat het ook werkt met een Content Security Policy die externe stylesheets blokkeert. Sta hiervoor `https://fonts.gstatic.com` toe in `font-src`.
