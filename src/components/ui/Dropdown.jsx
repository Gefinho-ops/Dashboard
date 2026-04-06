import { useState } from "react";

export default function Dropdown({
  options = [],
  onSelect,
  placeholder = "Selecione...",
}) {
  const [open, setopen] = useState(false);
  const [selected, setSelected] = useState(null);

  function handleSelection(option) {
    setSelected(option);
    onSelect(option);
    setopen(false);
  }

  return (
    <div className="relative w-48">
      {/* botão  */}
      <button
        onClick={() => setopen(!open)}
        className="w-full border p-2 rounded bg-white"
      >
        {selected || placeholder}
      </button>
      {/* lista  */}
      {open && (
        <ul className="absolute z-50 left-0 mt-2 w-full bg-white border rounded shadow">
          {options.map((opt) => (
            <li
              key={opt}
              onClick={() => handleSelection(opt)}
              className="p-2 hover:bg-gray-100 cursor-pointer"
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
