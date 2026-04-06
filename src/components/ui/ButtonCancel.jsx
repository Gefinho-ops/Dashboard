export default function ButtonCancel({ className, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`bg-red-400 hover:bg-red-500 text-md cursor-pointer p-1 rounded-md min-w-25 transition-colors duration-200 ${className}`}
    >
      {children || "Cancelar"}
    </button>
  );
}
