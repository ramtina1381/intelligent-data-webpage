import { useEffect, useState } from 'react';

// A tiny client-side router: real URLs (/services, /work, ...) with no extra dependency.
// vercel.json rewrites every non-file, non-API path to index.html so direct links and refreshes work.

// The Claude preview build (VITE_HASH_ROUTER=1) uses #services style links instead.
const HASH = import.meta.env.VITE_HASH_ROUTER === '1';
const toHref = (to) => (HASH ? (to === '/' ? '#' : `#${to.slice(1)}`) : to);

function current() {
  return clean(HASH ? `/${window.location.hash.slice(1)}` : window.location.pathname);
}

function clean(path) {
  const p = path.replace(/\/+$/, '');
  return p === '' ? '/' : p;
}

export function navigate(to) {
  if (clean(to) === current()) {
    window.scrollTo(0, 0);
    return;
  }
  window.history.pushState({}, '', toHref(to));
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function usePath() {
  const [path, setPath] = useState(current);
  useEffect(() => {
    const onPop = () => setPath(current());
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);
  return path;
}

export function Link({ to, onClick, children, ...rest }) {
  function handle(e) {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  }
  return <a href={toHref(to)} onClick={handle} {...rest}>{children}</a>;
}

// Old one-page links like /#contact still land on the right page.
const legacyHashes = {
  '#services': '/services',
  '#industries': '/services',
  '#process': '/',
  '#work': '/work',
  '#packages': '/pricing',
  '#faq': '/pricing',
  '#contact': '/contact',
};

export function redirectLegacyHash() {
  if (HASH) return;
  const to = legacyHashes[window.location.hash];
  if (to && clean(window.location.pathname) === '/') window.history.replaceState({}, '', to);
}
