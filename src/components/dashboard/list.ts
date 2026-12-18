// Lists in the dashboards: tabs, the search in the top bar, pages of ten, and status changes that this browser remembers.
import { changeStatus, statusChanges } from '../../data/store';
import { pageSearch } from './filter';
import { toast } from './toast';

const SIZE = 10;

const startList = (root: HTMLElement, search: HTMLInputElement | null, wanted: string | null) => {
  const list = root.dataset.list!;
  const statuses: Record<string, { label: string; tone?: string }> = JSON.parse(root.dataset.statuses ?? '{}');
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-show]')];
  const pages = root.querySelector<HTMLElement>('[data-pages]');
  const empty = root.querySelector<HTMLElement>('[data-empty]');
  const items = [...root.querySelectorAll<HTMLElement>('[data-item]')];
  let tab = tabs.find((item) => item.id === `show-${wanted}`) ?? tabs.find((item) => item.getAttribute('aria-pressed') === 'true');
  let page = 0;

  const setStatus = (item: HTMLElement, status: string) => {
    item.dataset.status = status;
    const pill = item.querySelector('[data-pill]');
    if (pill && statuses[status]) {
      pill.textContent = statuses[status].label;
      pill.className = `pill ${statuses[status].tone ?? ''}`;
    }
    item.querySelectorAll<HTMLElement>('[data-when]').forEach((part) => { part.hidden = !part.dataset.when!.split(' ').includes(status); });
  };

  const show = () => {
    const words = search?.value.trim().toLowerCase() ?? '';
    const shown = (tab?.dataset.show ?? root.dataset.only ?? '').split(' ').filter(Boolean);
    const found = items.filter((item) => (!shown.length || shown.includes(item.dataset.status!)) && (item.textContent ?? '').toLowerCase().includes(words));
    const size = pages ? SIZE : Math.max(items.length, 1);
    page = Math.min(page, Math.max(Math.ceil(found.length / size) - 1, 0));
    const visible = new Set(found.slice(page * size, (page + 1) * size));
    items.forEach((item) => { item.hidden = !visible.has(item); });
    tabs.forEach((item) => item.setAttribute('aria-pressed', String(item === tab)));
    if (empty) empty.hidden = found.length > 0;
    root.querySelector('table')?.toggleAttribute('hidden', !found.length);
    if (pages) {
      pages.hidden = found.length <= size;
      pages.querySelector('[data-range]')!.textContent = `${page * size + 1} to ${Math.min((page + 1) * size, found.length)} of ${found.length}`;
      pages.querySelector<HTMLButtonElement>('[data-turn="-1"]')!.disabled = page === 0;
      pages.querySelector<HTMLButtonElement>('[data-turn="1"]')!.disabled = (page + 1) * size >= found.length;
    }
    document.querySelectorAll<HTMLElement>('[data-count]').forEach((count) => {
      const counted = count.dataset.count!.split(' ');
      count.textContent = String([...document.querySelectorAll<HTMLElement>('[data-item]')].filter((item) => counted.includes(item.dataset.status!)).length).padStart(2, '0');
    });
  };

  const move = (item: HTMLElement, status: string) => {
    changeStatus(list, item.dataset.id!, status);
    setStatus(item, status);
    show();
  };

  tabs.forEach((item) => item.addEventListener('click', () => { tab = item; page = 0; show(); }));
  search?.addEventListener('input', () => { page = 0; show(); });
  pages?.querySelectorAll<HTMLButtonElement>('[data-turn]').forEach((button) => button.addEventListener('click', () => {
    page += Number(button.dataset.turn);
    show();
    root.scrollIntoView({ block: 'start' });
  }));
  root.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-to]');
    const item = button?.closest<HTMLElement>('[data-item]');
    if (!button || !item) return;
    const before = item.dataset.status!;
    move(item, button.dataset.to!);
    toast(`${item.dataset.name} ${button.dataset.done}`, () => move(item, before));
    // The pressed button is gone now, so the keyboard goes on from the tabs.
    tab?.focus({ preventScroll: true });
  });

  const changes = statusChanges(list);
  items.forEach((item) => { if (changes[item.dataset.id!]) setStatus(item, changes[item.dataset.id!]); });
  show();
};

export const startLists = () => {
  const params = new URLSearchParams(window.location.search);
  const search = pageSearch();
  if (search && params.has('q')) search.value = params.get('q')!;
  document.querySelectorAll<HTMLElement>('[data-list]').forEach((root) => startList(root, search, params.get('show')));
};
