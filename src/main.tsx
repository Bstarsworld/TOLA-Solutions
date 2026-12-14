import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { pageFromPath } from './routes';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App initialPage={pageFromPath(window.location.pathname) || 'home'} />
  </StrictMode>,
);
