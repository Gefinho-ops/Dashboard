export default function InputPassword({
  value,
  onChange,
  className,
  placeholder,
}) {
  return (
    <input
      type="password"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`border-none outline-none rounded-md ring focus:ring-2 p-2 ${className}`}
    />
  );
}
