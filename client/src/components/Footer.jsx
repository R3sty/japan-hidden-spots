export default function Footer() {
  return (
    <footer className="w-full h-20 flex justify-center items-center flex-col gap bg-gray-300">
      <nav className="flex items-center gap-2 text-gray-600 text-sm">
        <a href="/">Spots</a>
        <span>·</span>
        <a href="/spots/new">Add spot</a>
        <span>·</span>
        <a href="">My spots</a>
      </nav>
      <p className="text-gray-600 text-sm">&copy; Japan Hidden Spots</p>
    </footer>
  );
}
