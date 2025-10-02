import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [noResult, setNoResult] = useState(false);

  useEffect(() => {
    setNoResult(false);
  }, [searchText]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchText) {
      setNoResult(false);
      return;
    }

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node: Text) =>
          node.textContent?.toLowerCase().includes(searchText.toLowerCase())
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP,
      },
    );

    const node = walker.nextNode();
    if (node && node.parentElement) {
      setNoResult(false);
      node.parentElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    } else {
      setNoResult(true);
    }
  };

  return (
    <header className="w-full sticky top-0 z-50 bg-white flex justify-center py-2 px-1 shadow">
      <nav className="flex w-full max-w-[1100px] items-center justify-between rounded-3xl bg-white px-3 md:px-7 py-2 relative">
        {/* Logo */}
        <div className="flex items-center mr-0 md:mr-5">
          <img
            src="/images/logo.png"
            alt="Logo"
            width={48}
            height={48}
            className="rounded-full"
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden min-[600px]:flex flex-1 items-center justify-end space-x-6">
          {/* Search Bar Form */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-col relative max-w-md flex-1 min-w-[180px] max-w-[260px]"
            autoComplete="off"
          >
            <input
              type="text"
              placeholder="Search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className={`w-full rounded-full px-5 py-2 placeholder-gray-500 text-base md:text-lg shadow-inner border outline-none ${
                noResult
                  ? 'border-red-500 text-red-600'
                  : 'border-blue-200 bg-blue-100'
              }`}
              style={{ paddingRight: 36 }}
              aria-label="Search input"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-400"
              aria-label="Search button"
            >
              <svg
                width="20"
                height="20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-2-2" />
              </svg>
            </button>
            {/* No Results below search */}
            {noResult && (
              <span className="mt-1 text-sm text-red-600 font-medium select-none">
                No Results
              </span>
            )}
          </form>

          {/* Navigation Links */}
          <a
            href="/"
            className="text-gray-500 hover:text-gray-800 text-[15px] md:text-base"
          >
            Home
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-gray-800 text-[15px] md:text-base"
          >
            Courses
          </a>
          <a href="#" className="text-gray-700 font-medium py-2 text-base">
            About us
          </a>
          <a
            href="https://www.jrclasses.live/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 bg-orange-400 hover:bg-orange-500 text-white rounded-full px-6 py-2 text-[15px] md:text-lg font-semibold shadow transition-colors"
          >
            Login / Signup
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="min-[600px]:hidden p-2 flex items-center justify-center"
          aria-label="Toggle Navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            width="40"
            height="40"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            viewBox="0 0 32 32"
          >
            <line x1="8" y1="10" x2="24" y2="10" strokeLinecap="round" />
            <line x1="8" y1="16" x2="24" y2="16" strokeLinecap="round" />
            <line x1="8" y1="22" x2="24" y2="22" strokeLinecap="round" />
          </svg>
        </button>

        {/* Mobile Slide-Down Menu */}
        {menuOpen && (
          <div className="absolute top-[60px] left-0 w-full bg-white rounded-b-2xl shadow-lg flex flex-col items-stretch gap-2 px-4 py-5 min-[600px]:hidden z-50">
            <a
              href="/"
              onClick={() => setMenuOpen(false)}
              className="text-gray-700 font-medium py-2 text-base"
            >
              Home
            </a>
            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="text-gray-700 font-medium py-2 text-base"
            >
              Courses
            </a>
            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="text-gray-700 font-medium py-2 text-base"
            >
              About us
            </a>
            <a
              href="https://www.jrclasses.live/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 bg-orange-400 hover:bg-orange-500 text-white rounded-full text-base font-semibold py-3 shadow text-center"
            >
              Login / Signup
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;