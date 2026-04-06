import { NavLink } from "react-router-dom";

export default function LinkMenu({ className, to, children }) {
  return (
    <NavLink
      className={({ isActive }) =>
        `text-xl min-w-30 hover:opacity-70 relative pb-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full 
        ${isActive ? "after:w-full font-bold" : "after:w-0"} 
        ${className}`
      }
      to={to}
    >
      {children}
    </NavLink>
  );
}
