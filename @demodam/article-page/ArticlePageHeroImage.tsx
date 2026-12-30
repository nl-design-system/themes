/**
 * @license EUPL-1.2+
 * Copyright Gemeente Demodam
 */

import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export interface ArticlePageHeroImageProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
}

{
  /*
   * A full-width hero image. srcSet lets the browser pick a size for the viewport, and aspectRatio crops
   * it to a wide band. It sits in the first screenful, so it is not lazy-loaded: lazy loading suits
   * images below the top of the page, and here it would delay the largest image in the viewport.
   */
  /* This image carries no information the text does not, so it takes an empty alt. */
}

export const ArticlePageHeroImage = ({ children }: ArticlePageHeroImageProps) => children;

ArticlePageHeroImage.displayName = 'ArticlePage.HeroImage';
