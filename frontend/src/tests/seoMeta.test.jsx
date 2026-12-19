import { describe, it, expect, beforeEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import HomePage from '../pages/HomePage';
import ProductsPage from '../pages/ProductsPage';
import AboutPage from '../pages/AboutPage';
import ContactPage from '../pages/ContactPage';
import PrivacyPolicyPage from '../pages/PrivacyPolicyPage';

const routes = [
  { path: '/', element: <HomePage /> },
  { path: '/products', element: <ProductsPage /> },
  { path: '/about-us', element: <AboutPage /> },
  { path: '/contact-us', element: <ContactPage /> },
  { path: '/privacy-policy', element: <PrivacyPolicyPage /> },
];

describe('SEO Metadata, Canonical URLs & Structured Data', () => {
  beforeEach(() => {
    cleanup();
    document.head.innerHTML = '';
    document.title = '';
  });

  it('sets unique titles, descriptions, canonicals, and indexable robots on all 5 routes', () => {
    const titles = new Set();
    const descriptions = new Set();
    const canonicals = new Set();

    for (const r of routes) {
      cleanup();
      render(
        <MemoryRouter initialEntries={[r.path]}>
          <PageMeta />
          <Routes>
            <Route path={r.path} element={r.element} />
          </Routes>
        </MemoryRouter>
      );

      const title = document.title;
      const desc = document.head.querySelector('meta[name="description"]')?.getAttribute('content');
      const robots = document.head.querySelector('meta[name="robots"]')?.getAttribute('content');
      const canonical = document.head.querySelector('link[rel="canonical"]')?.getAttribute('href');

      expect(title).toBeTruthy();
      expect(desc).toBeTruthy();
      expect(robots).toBe('index, follow');
      expect(canonical).toBe(`https://mmengineeringworks.co.in${r.path}`);

      titles.add(title);
      descriptions.add(desc);
      canonicals.add(canonical);
    }

    expect(titles.size).toBe(5);
    expect(descriptions.size).toBe(5);
    expect(canonicals.size).toBe(5);
  });

  it('injects valid Product ItemList and BreadcrumbList JSON-LD on /products', () => {
    render(
      <MemoryRouter initialEntries={['/products']}>
        <PageMeta />
        <ProductsPage />
      </MemoryRouter>
    );

    const script = document.head.querySelector('script[data-page-schema="true"]');
    expect(script).not.toBeNull();
    const parsed = JSON.parse(script.textContent);
    expect(parsed['@context']).toBe('https://schema.org');
    expect(parsed['@graph']).toHaveLength(2);
    expect(parsed['@graph'][0]['@type']).toBe('BreadcrumbList');
    expect(parsed['@graph'][1]['@type']).toBe('ItemList');
    expect(parsed['@graph'][1].itemListElement).toHaveLength(4);
  });
});
