export default function ButtonLogout({ onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={`text-xl min-w-30 text-red-400 hover:opacity-70 cursor-pointer relative mb-3 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-red-400 after:transition-all after:duration-300 hover:after:w-full ${className}`}
    >
      Sair
    </button>
  );
}
