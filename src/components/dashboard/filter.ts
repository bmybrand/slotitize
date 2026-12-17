// Show only the items that match, and a short message in any list that ends up empty.
export const filterLists = (query: string, matches: (item: HTMLElement) => boolean = () => true) => {
  const words = query.trim().toLowerCase();
  document.querySelectorAll<HTMLElement>('[data-group]').forEach((group) => {
    let shown = 0;
    group.querySelectorAll<HTMLElement>('[data-item]').forEach((item) => {
      const visible = matches(item) && (item.textContent ?? '').toLowerCase().includes(words);
      item.hidden = !visible;
      if (visible) shown += 1;
    });
    const empty = group.querySelector<HTMLElement>('[data-empty]');
    if (empty) empty.hidden = shown > 0;
  });
};

export const pageSearch = () => document.querySelector<HTMLInputElement>('[data-page-search]');
