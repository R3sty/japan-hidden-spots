import hamburgerIcon from "../assets/hamburgerIcon.svg";
import { Link } from "react-router";

export default function Header() {
  return (
    <header className="w-full border-b border-[#737373] md:h-33.25">
      <div className="max-w-7xl 2xl:max-w-500 mx-auto h-16 md:h-full px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 ml-5 lg:ml-40">
          <span className="w-7 h-7 rounded-full border border-red-500 bg-red-400 shrink-0"></span>
          <span className="text-base font-bold">Hidden Spots</span>
        </Link>
        <button className="cursor-pointer mr-5 lg:hidden">
          <img src={hamburgerIcon} alt="mobile hamburger icon" />
        </button>
        <nav className="hidden lg:flex items-center gap-8 lg:mr-40 shrink-0">
          <Link to="/">Spots</Link>
          <Link to="">Add spot</Link>
          <Link to="">My spots</Link>
          <a
            href=""
            className="w-21 h-10.5 inline-flex items-center justify-center bg-red-400 p-2.5 rounded-md text-white"
          >
            Log in
          </a>
        </nav>
      </div>
    </header>
  );
}
