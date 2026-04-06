import { createContext, useMemo, useEffect } from "react";
import { useState } from "react";

export const SearchContext = createContext();

export default function SearchProvider({ children }) {
  const [search, setSearch] = useState("");
  const [debounceSearch, setDebounceSearch] = useState("");

  //observador do input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const value = useMemo(
    () => ({
      search,
      setSearch,
      debounceSearch,
    }),
    [search, debounceSearch],
  );

  return (
    <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
  );
}
