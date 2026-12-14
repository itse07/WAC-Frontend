import { useEffect, useState } from 'react';

export function usePickerSearch() {
  const [typed, setTyped] = useState('');
  const [query, setQuery] = useState({ search: '', page: 1 });
  const term = typed.trim();

  useEffect(() => {
    if (term === query.search) return;
    const timer = setTimeout(() => setQuery({ search: term, page: 1 }), 450);
    return () => clearTimeout(timer);
  }, [term, query.search]);

  return {
    typed, setTyped, ...query,
    startSearch: () => setQuery({ search: term, page: 1 }),
    setPage: page => setQuery({ search: term, page: term === query.search ? page : 1 }),
  };
}
