"use client";
/** Photos are too big for localStorage, so they live in IndexedDB on the same phone. */
const open = () =>
  new Promise<IDBDatabase>((ok, no) => {
    const r = indexedDB.open("cottoncraft", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("photos");
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
async function run<T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((ok, no) => {
      const t = db.transaction("photos", mode);
      const r = f(t.objectStore("photos"));
      t.oncomplete = () => ok(r.result);
      t.onerror = t.onabort = () => no(t.error ?? r.error);
    });
  } finally {
    db.close();
  }
}
export const getPhoto = (id: string) => run<string | undefined>("readonly", (s) => s.get(id));
export const putPhoto = (id: string, data: string) => run("readwrite", (s) => s.put(data, id));
export const deletePhoto = (id: string) => run("readwrite", (s) => s.delete(id));

/** Shrinks a camera photo to at most 1280 px. */
export async function shrink(file: File): Promise<string> {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k);
  c.height = Math.round(bmp.height * k);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  return c.toDataURL("image/jpeg", 0.82);
}
