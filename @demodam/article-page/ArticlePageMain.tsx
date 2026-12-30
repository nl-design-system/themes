/**
 * @license EUPL-1.2+
 * Copyright Gemeente Demodam
 */

import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export interface ArticlePageMainProps extends ComponentPropsWithoutRef<'main'> {
  children: ReactNode;
}

{
  /* The Grid after the Breadcrumb has no paddingTop, so the breadcrumb and the page title read as one block. */
  /* The Skip Link in the Page Layout targets this id, so the next Tab press lands in the main content. */
}

export const ArticlePageMain = ({ children, ...props }: ComponentPropsWithoutRef<'main'>) => (
  <main id="inhoud" {...props}>
    {children}
  </main>
);

ArticlePageMain.displayName = 'ArticlePage.Main';
