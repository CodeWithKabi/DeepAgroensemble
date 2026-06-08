export default function SearchBar({
  value,
  onChange,
  placeholder
}) {
  return (
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={onChange}
    />
  );
}