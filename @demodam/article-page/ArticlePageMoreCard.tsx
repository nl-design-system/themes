/**
 * @license EUPL-1.2+
 * Copyright Gemeente Demodam
 */

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Grid } from '@amsterdam/design-system-react';

export interface ArticlePageMoreCardProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
}

export const ArticlePageMoreCard = ({ children }: ArticlePageMoreCardProps) => (
  <Grid.Cell span={4}>{children}</Grid.Cell>
);

ArticlePageMoreCard.displayName = 'ArticlePage.MoreCard';
