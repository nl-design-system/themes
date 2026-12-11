---
"@nl-design-system-unstable/groningen-design-tokens": major
---
Conform changelog 25.0.0 zijn de volgende wijzigingen gemaakt:

**Common token fonts**

Font family uitgebreid met basis.text.font-family.primary en basis.text.font-family.secondary

Het token basis.text.font-family.default toegevoegd aangemerkt als depricated 

Font weight uitgebreid met basis.text.font-weight.normal

Het token basis.text.font-weight.medium hernoemd naar basis.text.font-weight.semi-bold

Het token basis.text.font-weight.default toegevoegd en aangemerkt als depricated

Voor de font sizes is nu een min en max variant toegevoegd, voor het meeschalen op verschillende beeldschermgroottes

Hierbij volgt 'font.size', dezelfde waarden als 'font.size.min'

'Font.size.max'-tokens baseren zich op een rekensom van: {basis.text.font-size.min.WAARDE} * 1.25.

Er is voor gekozen de door nl ds kernteam voorgestelde rekensom in eerste instantie aan te houden 

Rekensom in description toegevoegd 

**Common tokens size**

Voor space (inline, block, text, column en row), icon size en size in de common tokens zijn ook min en max varianten toegevoegd, voor het meeschalen op verschillende beeldschermgroottes

Hierbij volgt de standaard waarde, dezelfde waarde als 'size.min'. Bijvoorbeeld: basis.space.inline.2xs is qua waarde gelijk aan {basis.space.inline.min.2xs}

'Size.max'-tokens baseren zich op een rekensom

Voor space en size baseren max-tokens zich op een rekensom van {basis.space.space-type.max.WAARDE} *1.25

Voor icon size baseert deze zich op {basis.space.space-type.max.WAARDE} * {basis.text.line-height.WAARDE}

Er is voor gekozen de door nl ds kernteam voorgestelde rekensom in eerste instantie aan te houden. 

Rekensom in description toegevoegd

**Pre-sets**

Preset voor Viewpoint large toegevoegd met bijbehorende tokens

Preset voor Information dense toegevoegd met bijbehorende tokens 

Preset dark modus aangepast, zodat deze in lijn is met bovenstaande presets
