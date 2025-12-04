import React, { useState, useEffect } from "react";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  return (
    <nav className={`w-full sticky top-0 left-0 z-50 transition-colors duration-300 ${scrolled ? "bg-black" : "bg-green-100"}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo/Title */}
        <div className={`text-2xl font-bold transition-colors duration-300 ${scrolled ? "text-green-500" : "text-green-900"}`}>
          Rathna Horizon Tours
        </div>
        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 items-center">
          {["Home", "About", "Blog", "Packages", "Contact"].map((label, idx) => (
            <a
              key={label}
              href={["/", "/about", "/blog", "/packages", "/contact"][idx]}
              className={`group relative font-normal transition ${scrolled ? "text-white hover:text-green-400" : "text-black hover:text-green-500"}`}
            >
              {label}
              <span
                className={`
                  absolute left-0 -bottom-0.5 h-0.5 w-0 ${scrolled ? "bg-green-400" : "bg-green-500"} transition-all duration-300 group-hover:w-full group-hover:h-0.5
                `}
              ></span>
            </a>
          ))}
        {/*  <a
            href="/adventure"
            className={`ml-4 font-semibold px-6 py-2 rounded border border-black transition
              ${scrolled
                ? "bg-green-400 hover:bg-green-700 text-black border-white"
                : "bg-green-400 hover:bg-green-700 text-black"}
            `}
          >
            Start Your Adventure
          </a>*/}
        </div>
        {/* Hamburger Icon for Mobile: add relative */}
        <div className="md:hidden relative">
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">
            <svg
              className={`w-7 h-7 ${scrolled ? "text-white" : "text-black"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>

          {/* Menu as dropdown below hamburger */}
          {menuOpen && (
            <div className="absolute top-full right-0 w-80 bg-black z-50 flex flex-col space-y-4 px-6 py-4 rounded-b-lg shadow-lg">
              <a href="/" className="text-white" onClick={() => setMenuOpen(false)}>Home</a>
              <a href="/about" className="text-white" onClick={() => setMenuOpen(false)}>About</a>
              <a href="/blog" className="text-white" onClick={() => setMenuOpen(false)}>Blog</a>
              <a href="/packages" className="text-white" onClick={() => setMenuOpen(false)}>Packages</a>
              <a href="/contact" className="text-white" onClick={() => setMenuOpen(false)}>Contact</a>
              <a
                href="/adventure"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded text-center transition mt-2"
                onClick={() => setMenuOpen(false)}
              >
                Start Your Adventure
              </a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
