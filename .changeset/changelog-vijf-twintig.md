---
"@nl-design-system-unstable/groningen-design-tokens": major
---

Conform changelog 25.0.0 zijn de volgende wijzigingen gemaakt:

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
