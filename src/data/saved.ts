// Saved places are remembered in this browser.
import { load, save } from './store';

export const savedPlaces = () => load<string[]>('saved', []);

export const saveButtons = (changed?: () => void) => document.querySelectorAll<HTMLButtonElement>('[data-save]').forEach((button) => {
  const slug = button.dataset.save ?? '';
  const show = (saved: boolean) => button.setAttribute('aria-pressed', String(saved));
  show(savedPlaces().includes(slug));
  button.addEventListener('click', () => {
    const saved = button.getAttribute('aria-pressed') !== 'true';
    const others = savedPlaces().filter((item) => item !== slug);
    save('saved', saved ? [...others, slug] : others);
    show(saved);
    changed?.();
  });
});
