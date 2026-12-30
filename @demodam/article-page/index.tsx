/**
 * @license EUPL-1.2+
 * Copyright Gemeente Demodam
 */

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { forwardRef } from 'react';
import { TemplatePageLayout } from '../template-page-layout/index';

import { ArticlePageBreadcrumb } from './ArticlePageBreadcrumb';
import { ArticlePageMain } from './ArticlePageMain';
import { ArticlePageHeader } from './ArticlePageHeader';
import { ArticlePageHeroImage } from './ArticlePageHeroImage';
import { ArticlePageBody } from './ArticlePageBody';
import { ArticlePageSpotlight } from './ArticlePageSpotlight';
import { ArticlePageMore } from './ArticlePageMore';
import { ArticlePageMoreHeading } from './ArticlePageMoreHeading';
import { ArticlePageMoreCard } from './ArticlePageMoreCard';

export interface ArticlePageProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
}

const ArticlePageRoot = forwardRef<HTMLDivElement, ArticlePageProps>(function ArticlePage(props, forwardedRef) {
  const { children, ...restProps } = props;

  return (
    <TemplatePageLayout>
      <div ref={forwardedRef} {...restProps}>
        {children}
      </div>
    </TemplatePageLayout>
  );
});

ArticlePageRoot.displayName = 'ArticlePage';

export const ArticlePage = Object.assign(ArticlePageRoot, {
  Breadcrumb: ArticlePageBreadcrumb,
  Main: ArticlePageMain,
  Header: ArticlePageHeader,
  HeroImage: ArticlePageHeroImage,
  Body: ArticlePageBody,
  Spotlight: ArticlePageSpotlight,
  More: ArticlePageMore,
  MoreHeading: ArticlePageMoreHeading,
  MoreCard: ArticlePageMoreCard,
});
