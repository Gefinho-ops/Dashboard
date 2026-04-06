export default function ButtonTheme({ children, className }) {
  return (
    <button
      className={`bg-transparent min-w-25 text-md p-1 hover:text-green-400 transition-colors duration-300 cursor-pointer rounded-md ${className}`}
    >
      {children || "Mudar tema"}
    </button>
  );
}
