import { renderToString } from 'react-dom/server';
import App from './App';
import type { PageRoute } from './types';
export { PAGE_META, ROUTES, pathOf, SITE_URL } from './routes';

export function render(page: PageRoute) {
  return renderToString(<App initialPage={page} />);
}
