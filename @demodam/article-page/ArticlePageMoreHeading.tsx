/**
 * @license EUPL-1.2+
 * Copyright Gemeente Demodam
 */

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Grid } from '@amsterdam/design-system-react';

export interface ArticlePageMoreHeadingProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
}

{
  /*
   * Related articles outside the article’s <main>: as="aside" makes it a complementary landmark, and
   * aria-labelledby names that landmark after the heading below, whose id exists only to be referenced here.
   */
}
{
  /* The last Grid before the Page Footer takes a paddingBottom of 2x-large. */
}
{
  /*
   * The row gap would put an x-large below the heading, where the guidance asks for a medium at this size.
   * So the Grid gives up its gap, the heading sets the space itself, and the Subgrid puts the gap back
   * between the Cells.
   */
}

export const ArticlePageMoreHeading = ({ children }: ArticlePageMoreHeadingProps) => (
  <Grid.Cell span="all">{children}</Grid.Cell>
);

ArticlePageMoreHeading.displayName = 'ArticlePage.MoreHeading';
