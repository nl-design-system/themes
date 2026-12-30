/**
 * @license EUPL-1.2+
 * Copyright Gemeente Demodam
 */

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Grid } from '@amsterdam/design-system-react';

export interface ArticlePageHeaderProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
}

{
  /* A coloured section follows — the hero Image — so this Grid takes a paddingBottom of x-large. */
  /* ams-prose sets the vertical rhythm between the title, the date, and the lead of this Content Header. */
}
export const ArticlePageHeader = ({ children }: ArticlePageHeaderProps) => (
  <Grid paddingBottom="x-large">
    <Grid.Cell className="ams-prose" span={{ narrow: 4, medium: 7, wide: 9 }} start={{ narrow: 1, medium: 1, wide: 2 }}>
      {children}
    </Grid.Cell>
  </Grid>
);

ArticlePageHeader.displayName = 'ArticlePage.Header';
