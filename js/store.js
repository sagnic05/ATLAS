const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('atlas',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
export async function kv(key,value){const d=await db();return new Promise((ok,no)=>{const x=d.transaction('s',value?'readwrite':'readonly'),s=x.objectStore('s'),r=value?s.put(value,key):s.get(key);x.oncomplete=()=>{d.close();ok(r.result)};x.onerror=x.onabort=()=>{d.close();no(x.error)}})}
export const session=v=>kv('session',v);
export const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2);
// Copies localStorage saves into IndexedDB once. The originals are never deleted.
export async function migrate(get,set,legacy){const cur=await get();if(cur)return cur;const old=JSON.parse(legacy||'[]');if(!Array.isArray(old))throw Error('Old saves are unreadable.');await set(old.map(w=>({id:newId(),...w})));const copy=await get();if(copy?.length!==old.length)throw Error('Migration check failed.');return copy}
