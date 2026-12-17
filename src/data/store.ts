// Everything the pages remember is kept in this browser. There is no server yet.
export const load = <Value>(name: string, otherwise: Value): Value => {
  try { return JSON.parse(localStorage.getItem(`slotitize-${name}`) ?? 'null') ?? otherwise; } catch { return otherwise; }
};

export const save = (name: string, value: unknown) => {
  try { localStorage.setItem(`slotitize-${name}`, JSON.stringify(value)); } catch { /* Storage is blocked: the change lasts until the page is closed. */ }
};

// Bookings, businesses and so on that were cancelled, approved or moved to another status: { id: status }.
export const statusChanges = (list: string) => load<Record<string, string>>(`status-${list}`, {});
export const changeStatus = (list: string, id: string, status: string) => save(`status-${list}`, { ...statusChanges(list), [id]: status });
