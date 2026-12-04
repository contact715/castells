import type { NavigationData, PageView } from '../types';

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/\//g, ' ')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

export const titleize = (value: string) =>
  value
    .replace(/[-_]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

export const buildBlogPostPath = (id?: string | number) => (id != null ? `/blog/${encodeURIComponent(String(id))}` : '/blog');
export const buildCaseStudyPath = (id?: string | number) => (id != null ? `/case-studies/${encodeURIComponent(String(id))}` : '/work');
export const buildServicePath = (slug?: string) => (slug ? `/services/${encodeURIComponent(slug)}` : '/services');
export const buildIndustryPath = (slug?: string) => (slug ? `/industries/${encodeURIComponent(slug)}` : '/industries');
export const buildAuthorPath = (id?: string) => (id ? `/team/${encodeURIComponent(id)}` : '/team');

export const routeFromPathname = (pathname: string): { page: PageView; data?: NavigationData } => {
  const clean = pathname.replace(/\/+$/, '') || '/';

  // Parameterized routes
  if (clean.startsWith('/blog/')) {
    const idPart = decodeURIComponent(clean.replace('/blog/', ''));
    const id = Number(idPart);
    if (!Number.isNaN(id) && id > 0) return { page: 'blog-post', data: { id } };
    return { page: 'blog' };
  }

  if (clean.startsWith('/case-studies/')) {
    const id = decodeURIComponent(clean.replace('/case-studies/', ''));
    if (id) return { page: 'case-study', data: { id } };
    return { page: 'work' };
  }

  if (clean.startsWith('/services/')) {
    const id = decodeURIComponent(clean.replace('/services/', ''));
    if (id) return { page: 'service', data: { id, name: titleize(id) } };
    return { page: 'services' };
  }

  if (clean.startsWith('/industries/')) {
    const id = decodeURIComponent(clean.replace('/industries/', ''));
    if (id) return { page: 'industry', data: { id, name: titleize(id) } };
    return { page: 'industries' };
  }

  if (clean.startsWith('/academy/')) {
    // /academy/<раздел> и /academy/<раздел>/<урок>
    const хвост = decodeURIComponent(clean.replace('/academy/', ''));
    const [раздел, урок] = хвост.split('/').filter(Boolean);
    if (раздел && урок) {
      return { page: 'academy-lesson', data: { id: урок, track: раздел, name: titleize(урок) } };
    }
    if (раздел) return { page: 'academy-track', data: { id: раздел, name: titleize(раздел) } };
    return { page: 'academy' };
  }

  if (clean.startsWith('/learn/')) {
    const id = decodeURIComponent(clean.replace('/learn/', ''));
    if (id) return { page: 'answer', data: { id, name: titleize(id) } };
    return { page: 'learn' };
  }

  if (clean.startsWith('/team/')) {
    const id = decodeURIComponent(clean.replace('/team/', ''));
    if (id) return { page: 'author', data: { id, name: titleize(id) } };
    return { page: 'team' };
  }

  // Static routes
  switch (clean) {
    case '/':
      return { page: 'home' };
    case '/work':
      return { page: 'work' };
    case '/case-studies':
      return { page: 'work' };
    case '/about':
      return { page: 'about' };
    case '/blog':
      return { page: 'blog' };
    case '/contact':
      return { page: 'contact' };
    case '/book':
      return { page: 'book' };
    case '/team':
      return { page: 'team' };
    case '/services':
      return { page: 'services' };
    case '/pricing':
      return { page: 'pricing' };
    case '/roseville-marketing-agency':
      return { page: 'roseville' };
    case '/learn':
      return { page: 'learn' };
    case '/academy':
      return { page: 'academy' };
    case '/industries':
      return { page: 'industries' };
    case '/thank-you':
      return { page: 'thank-you', data: { name: 'general' } };
    case '/privacy-policy':
      return { page: 'privacy-policy' };
    case '/terms':
      return { page: 'terms' };
    case '/cookie-policy':
      return { page: 'cookie-policy' };
    case '/lead-form':
      return { page: 'lead-form' };
    case '/lead-form/thank-you':
      return { page: 'lead-thank-you' };
    case '/404':
      return { page: 'not-found' };
    default:
      return { page: 'not-found' };
  }
};

export const pathnameFromRoute = (page: PageView, data?: NavigationData | null): string | null => {
  switch (page) {
    case 'home':
      return '/';
    case 'work':
      return '/work';
    case 'case-study':
      return buildCaseStudyPath(data?.id);
    case 'about':
      return '/about';
    case 'pricing':
      return '/pricing';
    case 'roseville':
      return '/roseville-marketing-agency';
    case 'learn':
      return '/learn';
    case 'answer':
      return data?.id ? `/learn/${encodeURIComponent(String(data.id))}` : '/learn';
    case 'academy':
      return '/academy';
    case 'academy-track':
      return data?.id ? `/academy/${encodeURIComponent(String(data.id))}` : '/academy';
    case 'academy-lesson':
      return data?.id && data?.track
        ? `/academy/${encodeURIComponent(String(data.track))}/${encodeURIComponent(String(data.id))}`
        : '/academy';
    case 'blog':
      return '/blog';
    case 'blog-post':
      return buildBlogPostPath(data?.id);
    case 'contact':
      return '/contact';
    case 'book':
      return '/book';
    case 'team':
      return '/team';
    case 'author':
      return buildAuthorPath(data?.id != null ? String(data.id) : undefined);
    case 'services':
      return '/services';
    case 'service':
      return buildServicePath(data?.id != null ? String(data.id) : undefined);
    case 'industries':
      return '/industries';
    case 'industry':
      return buildIndustryPath(data?.id != null ? String(data.id) : undefined);
    case 'thank-you':
      return '/thank-you';
    case 'privacy-policy':
      return '/privacy-policy';
    case 'terms':
      return '/terms';
    case 'cookie-policy':
      return '/cookie-policy';
    case 'lead-form':
      return '/lead-form';
    case 'lead-thank-you':
      return '/lead-form/thank-you';
    case 'not-found':
      return '/404';
    default:
      return null;
  }
};




