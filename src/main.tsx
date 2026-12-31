import React, { useEffect, useState } from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

function RoutedApp() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    document.documentElement.classList.add('app-hydrated');

    function handlePopState() {
      setPathname(window.location.pathname);
    }

    function handleInternalNavigation(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>('a[href]');
      if (
        !link ||
        link.target ||
        link.hasAttribute('download') ||
        link.getAttribute('href')?.startsWith('#')
      ) {
        return;
      }

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname) return;

      event.preventDefault();
      window.history.pushState(null, '', `${destination.pathname}${destination.search}${destination.hash}`);
      setPathname(destination.pathname);
      window.scrollTo(0, 0);
    }

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('click', handleInternalNavigation);
    return () => {
      document.documentElement.classList.remove('app-hydrated');
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleInternalNavigation);
    };
  }, []);

  return <App pathname={pathname} />;
}

hydrateRoot(
  document.getElementById('root')!,
  <React.StrictMode>
    <RoutedApp />
  </React.StrictMode>,
);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error: unknown) => {
      console.error('The offline site shell could not be registered.', error);
    });
  });
}
