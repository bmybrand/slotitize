// Photos a business adds in its dashboard. There is no server yet, so the files are kept in this browser (IndexedDB).
const open = () => new Promise<IDBDatabase>((done, fail) => {
  const request = indexedDB.open('slotitize-photos', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('files');
  request.onsuccess = () => done(request.result);
  request.onerror = () => fail(request.error);
});

const run = async <T>(mode: IDBTransactionMode, work: (files: IDBObjectStore) => IDBRequest<T>) => {
  const base = await open();
  return new Promise<T>((done, fail) => {
    const request = work(base.transaction('files', mode).objectStore('files'));
    request.onsuccess = () => done(request.result);
    request.onerror = () => fail(request.error);
  });
};

export const readFile = (id: string) => run<Blob | undefined>('readonly', (files) => files.get(id));
export const keepFile = (id: string, file: Blob) => run('readwrite', (files) => files.put(file, id));
export const dropFile = (id: string) => run('readwrite', (files) => files.delete(id));
// Forget the files of photos that were removed.
export const keepOnly = async (ids: string[]) => {
  const stored = await run<IDBValidKey[]>('readonly', (files) => files.getAllKeys());
  await Promise.all(stored.filter((id) => !ids.includes(String(id))).map((id) => dropFile(String(id))));
};
