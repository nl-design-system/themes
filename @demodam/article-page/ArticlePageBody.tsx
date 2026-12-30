/**
 * @license EUPL-1.2+
 * Copyright Gemeente Demodam
 */

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Grid } from '@amsterdam/design-system-react';

export interface ArticlePageBodyProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
}

{
  /*
   * The body sits in a narrower cell, indented one column on wider screens, for a comfortable reading
   * measure.
   */
  /*
   * Typography comes from each component’s own class; ams-prose only sets the vertical rhythm.
   */
}
export const ArticlePageBody = ({ children }: ArticlePageBodyProps) => (
  <Grid paddingVertical="x-large">
    <Grid.Cell className="ams-prose" span={{ narrow: 4, medium: 6, wide: 7 }} start={{ narrow: 1, medium: 2, wide: 3 }}>
      {children}
    </Grid.Cell>
  </Grid>
);

ArticlePageBody.displayName = 'ArticlePage.Body';
