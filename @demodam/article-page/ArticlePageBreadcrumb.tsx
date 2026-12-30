/**
 * @license EUPL-1.2+
 * Copyright Gemeente Demodam
 */

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Grid } from '@amsterdam/design-system-react';

export interface ArticlePageBreadcrumbProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
}

{
  /* Keep the breadcrumb in its own Grid above <main>, so it sits outside the main content region. */
}
export const ArticlePageBreadcrumb = ({ children }: ArticlePageBreadcrumbProps) => (
  <Grid paddingTop="large">
    <Grid.Cell span={{ narrow: 4, medium: 7, wide: 9 }} start={{ narrow: 1, medium: 1, wide: 2 }}>
      {children}
    </Grid.Cell>
  </Grid>
);

ArticlePageBreadcrumb.displayName = 'ArticlePage.Breadcrumb';
