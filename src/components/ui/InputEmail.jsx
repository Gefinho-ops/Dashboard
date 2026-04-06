export default function InputEmail({
  value,
  onChange,
  className,
  placeholder,
}) {
  return (
    <input
      type="email"
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      className={`border-none outline-none rounded-md ring focus:ring-2 p-2 ${className}`}
    />
  );
}
