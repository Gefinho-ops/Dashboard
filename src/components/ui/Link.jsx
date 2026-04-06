export default function Link({ children, className, href }) {
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
