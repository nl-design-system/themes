# Article Page

Verschilt van de docs, dit is van de organisatie zelf.
Hier kunnen ook bijvoorbeeld eisen in staan zoals dat een KVK verplicht is in de footer; dit kan namelijk verschillen per organisatie, waardoor het niet in de documentatie op NL Design System terecht komt.

## Getting started

Stuff about how to install and use. This is a fake package and a POC so imagine it.

## Usage guidelines

### When to use

Use this page for a single dated article: a news item, a press release, or a blog post.

### When not to use

Use a [News Overview Page](/docs/pages-public-news-overview-page--docs) to list several of them.
Use an [Information Page](/docs/pages-public-information-page--docs) for a topic that stays true rather than one that happened on a date.

## Structure

- The [Breadcrumb](/docs/components-navigation-breadcrumb--docs) has its own [Grid](/docs/components-layout-grid--docs) to separate its `nav` element from the `main` wrapping the article content.
- The Content Header contains the title, a [Metadata](/docs/components-text-metadata--docs) with the publication date, and the lead paragraph.
- A full-width hero [Image](/docs/components-media-image--docs) separates the Content Header from the body.
  It uses a 16:5 aspect ratio.
- The body ends with a [Link List](/docs/components-navigation-link-list--docs) of related articles.
- A [Spotlight](/docs/components-containers-spotlight--docs) holds a newsletter call-to-action.
- The page closes with a Grid of [Cards](/docs/components-navigation-card--docs) referring to other recent news.

## Layout and spacing

- The Grids use the [recommended Cell sizes](/docs/pages-guidelines-layout-and-spacing--docs#how-to-size-the-grid-cells).
- The [Prose](/docs/utilities-css-prose--docs) utility class sets the vertical space within the Content Header and within the article body.
  Each of those Cells carries the class; the space between them is a padding of the Grid.

## Accessibility

The Breadcrumb takes a Grid above `main`, so its `nav` element stays outside the article rather than reading as part of it.

Two blocks sit outside `main` as well: the newsletter Spotlight and the related articles below it.
Each renders with `as="aside"` and is named by `aria-labelledby` pointing at its own heading, so both reach a screen reader as complementary landmarks that can be skipped to or past.
The headings they point at carry an `id` that exists only to be referenced.

The hero Image and the Card images take an empty `alt`, because the text beside them already says what they show.

## See also

- [News Overview Page](/docs/pages-public-news-overview-page--docs) – lists articles like this one.
- [Spotlight](/docs/components-containers-spotlight--docs) – the call-to-action band, and what its contents need.
- [Layout and spacing](/docs/pages-guidelines-layout-and-spacing--docs) – the values behind the section above.
