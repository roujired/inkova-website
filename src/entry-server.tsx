import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.tsx';

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}

export { allRoutes, pathFor, LANG_ORDER } from './lib/routes';
export { buildHead, headToHtml, metaFor, SITE_URL } from './lib/seo';
export { NICHE_DATA } from './data/niches';
export { PUBLIC_WORK } from './data/work';
export { SERVICES } from './data/services';
export { POSTS, postsFor } from './data/blog';
export { langsFor } from './lib/routes';
export { FAQ } from './data/faq';
export { SEARCH_TERMS } from './data/searchTerms';
export { mediaUrl } from './data/work';
