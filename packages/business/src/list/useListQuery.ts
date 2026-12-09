import { useEffect, useState } from 'react';
export interface ListQuery {
  keyword: string;
  scope: string;
  type: string;
  page: number;
}
export function useListQuery(prefix: string, syncUrl: boolean) {
  const read = (): ListQuery => {
    const query = new URLSearchParams(syncUrl ? window.location.search : '');
    const page = Number(query.get(`${prefix}page`));
    return {
      keyword: query.get(`${prefix}q`) ?? '',
      scope: query.get(`${prefix}scope`) ?? 'all',
      type: query.get(`${prefix}type`) ?? '',
      page: Number.isInteger(page) && page > 0 ? page : 1,
    };
  };
  const [query, setQuery] = useState(read);
  const [selected, setSelected] = useState<string[]>([]);
  useEffect(() => {
    if (!syncUrl) return;
    const url = new URL(window.location.href);
    Object.entries({
      q: query.keyword,
      scope: query.scope === 'all' ? '' : query.scope,
      type: query.type,
      page: query.page === 1 ? '' : String(query.page),
    }).forEach(([key, value]) => {
      if (value) url.searchParams.set(`${prefix}${key}`, value);
      else url.searchParams.delete(`${prefix}${key}`);
    });
    window.history.replaceState(null, '', url);
  }, [query, prefix, syncUrl]);
  useEffect(() => {
    if (!syncUrl) return;
    const pop = () => {
      setQuery(read());
      setSelected([]);
    };
    window.addEventListener('popstate', pop);
    return () => window.removeEventListener('popstate', pop);
  }, [prefix, syncUrl]);
  const update = (patch: Partial<ListQuery>, filter = true) => {
    setQuery((current) => ({ ...current, ...patch, ...(filter ? { page: 1 } : {}) }));
    if (filter) setSelected([]);
  };
  const clear = () => update({ keyword: '', scope: 'all', type: '' });
  return { query, update, clear, selected, setSelected };
}
