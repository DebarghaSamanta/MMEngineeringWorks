import { useEffect } from 'react';

const SITE_URL = 'https://mmengineeringworks.co.in';

export default function PageCanonical({ path }) {
  useEffect(() => {
    const normalized = path === '/' ? '/' : path.replace(/\/+$/, '');
    const href = `${SITE_URL}${normalized}`;
    let el = document.head.querySelector('link[rel="canonical"]');
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', 'canonical');
      document.head.appendChild(el);
    }
    el.setAttribute('href', href);
  }, [path]);

  return null;
}
