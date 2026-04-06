export default function Card({ children, className }) {
  return <div className={`rounded-xl shadow p-4 ${className}`}>{children}</div>;
}
