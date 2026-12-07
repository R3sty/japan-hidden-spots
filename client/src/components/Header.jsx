export default function Header() {
  return (
    <header className="w-full h-16 px-4 flex justify-between items-center border-b border-[#737373]">
      <a href="" className="flex items-center gap-2">
        <span className="w-7 h-7 rounded-full border border-red-500 bg-red-400"></span>
        <span className="text-base font-bold">Hidden Spots</span>
      </a>
      <button className="cursor-pointer">
        <img src="/src/assets/hamburgericon.svg" alt="mobile hamburger icon" />
      </button>
    </header>
  );
}
