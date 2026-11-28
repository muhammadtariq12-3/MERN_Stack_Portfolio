import { useEffect, useState } from "react";
import { store } from "./lib/store";
export const api = async (url, opt = {}) => {
  const r = await fetch(url, opt);
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || "Something went wrong.");
  return r.json();
};
export const adminReq = (url, opt = {}) =>
  api(url, { ...opt, headers: { ...(opt.headers || {}), "x-admin-key": store.get("adminKey", "") } });
export function useFetchState(url, init) {
  const [d, setD] = useState(init);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    api(url).then(setD).catch(() => {}).finally(() => setLoading(false));
  }, [url]);
  return [d, loading];
}
export const useFetch = (url, init) => useFetchState(url, init)[0];
