import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Insights", path: "/insights" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Tron Volt", path: "/tron-volt" },
  { name: "Featured Works", path: "/#featured-works" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 w-full bg-[#050505] px-5 text-white sm:px-10 lg:px-[6%] pt-5">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between border-b border-white/15 pb-4">
        <Link to="/" className="shrink-0">
          <img src={logo} alt="TRON Digital" className="h-10 w-auto object-contain sm:h-15" />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="whitespace-nowrap text-[12px] text-white/85 no-underline transition hover:text-purple-300"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Contact button - desktop only */}
          <a
            href="/contact"
            className="hidden shrink-0 items-center gap-3 rounded-full bg-purple-400 px-6 py-3 text-[12px] text-white no-underline transition hover:bg-purple-300 lg:inline-flex"
          >
            Contact Us
            <span className="text-base">↗</span>
          </a>

          {/* Hamburger - mobile and tablet only */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xl text-white lg:hidden"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="absolute left-0 top-full w-full border-b border-white/15 bg-[#090909] px-6 py-6 shadow-xl lg:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-white/85 no-underline transition hover:text-purple-300"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
