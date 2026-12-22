import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://mmengineeringworks.co.in';
const ORG_ID = `${SITE_URL}/#organization`;

const ROUTE_META = {
  '/': {
    title: 'M.M Engineering Works | Industrial Fastener Manufacturer Since 1990',
    description:
      'Kolkata-based B2B manufacturer of precision cold-headed machine screws, stainless steel fasteners, solid rivets, and semi-tubular rivets in MS, SS, Aluminium, Copper, and Brass since 1990.',
    canonical: `${SITE_URL}/`,
    image: `${SITE_URL}/products/DEB_7437.webp`,
  },
  '/products': {
    title: 'Products | Machine Screws, SS Fasteners & Rivets - M.M Engineering Works',
    description:
      'Explore cold-forged Machine Screws (Imperial, Metric, BA), Stainless Steel Screw Fasteners (SS 304/316/410), Solid Precision Rivets, and Semi-Tubular Rivets manufactured in Kolkata.',
    canonical: `${SITE_URL}/products`,
    image: `${SITE_URL}/products/DEB_7434.webp`,
    breadcrumbName: 'Products',
  },
  '/about-us': {
    title: 'About Us | 35+ Years of Fastener Manufacturing - M.M Engineering Works',
    description:
      'Established in 1990 in Kolkata, M.M Engineering Works manufactures high-tensile screws and cold-forged rivets with ISO 9001:2015 quality compliance and EN 10204 3.1 traceability.',
    canonical: `${SITE_URL}/about-us`,
    image: `${SITE_URL}/logo.png`,
    breadcrumbName: 'About Us',
  },
  '/contact-us': {
    title: 'Contact Us & Request RFQ | M.M Engineering Works Kolkata',
    description:
      'Request a formal B2B fastener quotation (Form MM-104) or contact our Kolkata factory at 82/1, Raja Ram Mohan Roy Road. Tel: 9433293756, WhatsApp: 9674661021, Email: mmeworks10@gmail.com.',
    canonical: `${SITE_URL}/contact-us`,
    image: `${SITE_URL}/logo.png`,
    breadcrumbName: 'Contact Us',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | M.M Engineering Works',
    description:
      'Privacy policy detailing how M.M Engineering Works collects, uses, and protects RFQ contact details and uploaded engineering drawings.',
    canonical: `${SITE_URL}/privacy-policy`,
    image: `${SITE_URL}/logo.png`,
    breadcrumbName: 'Privacy Policy',
  },
};

const PRODUCTS_SCHEMA = {
  '@type': 'ItemList',
  '@id': `${SITE_URL}/products#catalog`,
  name: 'M.M Engineering Works Standard Production Portfolio',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'Product',
        name: 'Machine Screws',
        category: 'Industrial Screws',
        description:
          'Precision cold-headed machine screws manufactured in Phillips, Round, Pan, CSK, Cheese, and Washer head formats across Imperial (5/32", 3/16", 1/4" dia up to 2" long), Metric (M4, M5, M6 up to 2" long), and BA (2BA, 4BA) thread standards.',
        material: ['Mild Steel', 'Copper', 'Brass'],
        image: `${SITE_URL}/products/DEB_7434.webp`,
        url: `${SITE_URL}/products`,
        manufacturer: { '@id': ORG_ID },
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'Product',
        name: 'Stainless Steel Screw Fasteners',
        category: 'Industrial Screws',
        description:
          'Corrosion-resistant stainless steel screw fasteners (SS 304 / 316 / 410) in Phillips, Round, Pan, CSK, Cheese, and Washer head formats across Metric, Imperial, and BA sizes.',
        material: ['Stainless Steel (SS 304 / 316 / 410)'],
        image: `${SITE_URL}/products/DEB_7437.webp`,
        url: `${SITE_URL}/products`,
        manufacturer: { '@id': ORG_ID },
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'Product',
        name: 'Solid Precision Rivets',
        category: 'Industrial Rivets',
        description:
          'Cold-forged solid rivets available in Round/Dome, Pan, CSK, and Cheese head profiles in Natural, Zinc, and Brass coated finishes for premium fastening applications.',
        material: ['Aluminium', 'Mild Steel', 'Copper', 'Brass'],
        image: `${SITE_URL}/products/DEB_7404.webp`,
        url: `${SITE_URL}/products`,
        manufacturer: { '@id': ORG_ID },
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': 'Product',
        name: 'Semi-Tubular Rivets',
        category: 'Industrial Rivets',
        description:
          'Hollow-ended semi-tubular rivets (DIN 7339 / Industrial) in Round/Dome, Pan, and CSK head profiles requiring reduced upsetting force for high-volume industrial fastening lines.',
        material: ['Mild Steel', 'Aluminium', 'Copper', 'Brass'],
        image: `${SITE_URL}/products/DEB_7420.webp`,
        url: `${SITE_URL}/products`,
        manufacturer: { '@id': ORG_ID },
      },
    },
  ],
};

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => {
      if (k !== 'content') el.setAttribute(k, v);
    });
    document.head.appendChild(el);
  }
  el.setAttribute('content', attrs.content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const meta = ROUTE_META[normalizedPath] || ROUTE_META['/'];

    document.title = meta.title;
    upsertMeta('meta[name="description"]', { name: 'description', content: meta.description });
    upsertMeta('meta[name="robots"]', { name: 'robots', content: 'index, follow' });
    upsertLink('canonical', meta.canonical);

    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: meta.title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: meta.description });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: meta.canonical });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: meta.image });

    const existingScript = document.head.querySelector('script[data-page-schema="true"]');
    const graph = [];

    if (meta.breadcrumbName) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.breadcrumbName,
            item: meta.canonical,
          },
        ],
      });
    }

    if (pathname === '/products') {
      graph.push(PRODUCTS_SCHEMA);
    }

    if (graph.length > 0) {
      const script = existingScript || document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-page-schema', 'true');
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [pathname]);

  return null;
}
