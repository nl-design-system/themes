/**
 * @license EUPL-1.2+
 * Copyright Gemeente Demodam
 */

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Grid } from '@amsterdam/design-system-react';

export interface ArticlePageMoreProps extends ComponentPropsWithoutRef<'div'> {
  heading: ReactNode;
  children: ReactNode;
}

{
  /*
   * Related articles outside the article’s <main>: as="aside" makes it a complementary landmark, and
   * aria-labelledby names that landmark after the heading below, whose id exists only to be referenced here.
   */
  /* The last Grid before the Page Footer takes a paddingBottom of 2x-large. */
  /*
   * The row gap would put an x-large below the heading, where the guidance asks for a medium at this size.
   * So the Grid gives up its gap, the heading sets the space itself, and the Subgrid puts the gap back
   * between the Cells.
   */
}
export const ArticlePageMore = ({ heading, children }: ArticlePageMoreProps) => (
  <Grid aria-labelledby="meer-nieuws" as="aside" gapVertical="none" paddingBottom="2x-large" paddingTop="x-large">
    {heading}
    <Grid.Subgrid gapVertical="x-large" span="all">
      {children}
    </Grid.Subgrid>
  </Grid>
);

ArticlePageMore.displayName = 'ArticlePage.More';
