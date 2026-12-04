import { useEffect } from 'react';

/**
 * Страница всегда светлая, даже если у посетителя выбрана тёмная тема: блок
 * записи Mosco один и светлый. При уходе со страницы тема возвращается.
 */
export const useLightOnly = () => {
  useEffect(() => {
    const root = document.documentElement;
    const lighten = () => root.classList.contains('dark') && root.classList.remove('dark');
    lighten();
    // Тему может вернуть смена темы в самом телефоне (index.tsx).
    const watcher = new MutationObserver(lighten);
    watcher.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => {
      watcher.disconnect();
      if (localStorage.getItem('theme') === 'dark') root.classList.add('dark');
    };
  }, []);
};
