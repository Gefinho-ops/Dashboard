import { Search } from "lucide-react";
import useSearch from "../../hooks/useSearch";

export default function InputSearch({ className, placeholder = "Buscar..." }) {
  const { search, setSearch } = useSearch();
  return (
    <div className={`relative w-full max-w-md ${className}`}>
      <input
        className="w-full rounded-2xl p-2 ml-5 ring ring-gray-400 outline-none focus:ring-2 focus:ring-blue-400"
        placeholder={placeholder}
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Search className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400" />
    </div>
  );
}
