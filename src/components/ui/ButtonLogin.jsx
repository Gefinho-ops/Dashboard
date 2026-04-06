export default function ButtonLogin({ className, children, onClick }) {
  return (
    <button
      type="submit"
      onClick={onClick}
      className={`bg-blue-400 hover:bg-blue-500 text-md cursor-pointer p-1 rounded-md min-w-25 transition-colors duration-200 ${className}`}
    >
      {children || "Login"}
    </button>
  );
}
