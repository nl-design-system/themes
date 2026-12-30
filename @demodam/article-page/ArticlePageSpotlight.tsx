/**
 * @license EUPL-1.2+
 * Copyright Gemeente Demodam
 */

import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export interface ArticlePageSpotlightProps extends ComponentPropsWithoutRef<'aside'> {
  children: ReactNode;
}

{
  /*
   * A newsletter call-out outside <main>: as="aside" makes it a complementary landmark, and aria-labelledby
   * names that landmark after the heading below, whose id exists only to be referenced here.
   */
}
export const ArticlePageSpotlight = ({ children }: ArticlePageSpotlightProps) => (
  <aside aria-labelledby="blijf-op-de-hoogte">{children}</aside>
);

ArticlePageSpotlight.displayName = 'ArticlePage.Spotlight';
