export default function Table({ data, columns, onSelect, className }) {
  return (
    <table
      className={`text-center table-fixed border-collapse w-full ${className}`}
    >
      <thead className="bg-slate-50/50 border-b border-slate-200">
        <tr>
          {columns.map((col) => (
            <th
              key={col.key}
              className="text-xs px-6 py-4 font-semibold uppercase tracking-wider text-slate-500"
            >
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {data.map((item) => (
          <tr
            key={item.nome}
            className="min-w-30 group cursor-pointer hover:bg-blue-50/30 hover:text-slate-400 transition-colors duration-200 py-2"
          >
            {columns.map((col) => (
              <td
                key={col.key}
                className="px-6 py-4 text-sm text-slate-600 font-medium"
                onClick={() => onSelect(item)}
              >
                {col.render ? col.render(item) : item[col.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
