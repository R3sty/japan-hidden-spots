export default function FilterButton({ children }) {
  return (
    <button
      className="rounded-full border px-3 py-1.5 text-sm cursor-pointer m-1"
      type="button"
    >
      {children}
    </button>
  );
}
