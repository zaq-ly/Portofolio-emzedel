import { createRoot } from 'react-dom/client';
import { Studio } from 'sanity';
import config from './config';

export const mount = (container) => {
  document.title = 'Admin Portofolio';
  document.body.style.margin = '0';
  createRoot(container).render(
    <div style={{ height: '100vh' }}>
      <Studio config={config} />
    </div>,
  );
};
