export default function ButtonAdd({ className, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`bg-green-400 hover:bg-green-500 text-md cursor-pointer p-1 rounded-md min-w-25 transition-colors duration-200 ${className}`}
    >
      {children || "Adicionar"}
    </button>
  );
}
