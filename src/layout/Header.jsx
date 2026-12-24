import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { navCategories } from "../data/navcategories";

const Header = () => {
  const [openId, setOpenId] = useState(null);
  const [activeId, setActiveId] = useState("groceries");
  const [searchQuery, setSearchQuery] = useState("");
  const headerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenId(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const activeCategory = navCategories.find((cat) => cat.id === openId);

  return (
    <div ref={headerRef} className="site-header-wrapper">
      <header className="main-header">
        {/* Left Logo Section */}
        <div className="header-left">
          <button
            type="button"
            className="menu-btn"
            aria-label="Open menu"
            onClick={() => navigate("/categories")}
          >
            <svg viewBox="0 0 24 24">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <Link to="/" className="logo-link">
            <h2 className="logo">MegaMart</h2>
          </Link>
        </div>

        {/* Search Section */}
        <form className="header-search" onSubmit={handleSearchSubmit}>
          <svg className="search-icon" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 5 5" />
          </svg>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search essentials, groceries and more..."
          />

          <button
            type="button"
            className="filter-btn"
            aria-label="Search options"
            onClick={() => navigate("/filters")}
          >
            <svg viewBox="0 0 24 24">
              <path d="M4 6h16M4 12h16M4 18h16" />
              <circle cx="7" cy="6" r="1" />
              <circle cx="15" cy="12" r="1" />
              <circle cx="9" cy="18" r="1" />
            </svg>
          </button>
        </form>

        {/* Right Section */}
        <div className="header-right">
          <Link to="/auth" className="header-account">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
            </svg>
            <span>Sign Up/Sign In</span>
          </Link>

          <Link to="/cart" className="header-cart">
            <svg viewBox="0 0 24 24">
              <path d="M3 3h2l2.5 13h11L21 7H6" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            <span>Cart</span>
          </Link>
        </div>
      </header>

      {/* Category Dropdown Bar */}
      <div
        className="category-bar-wrapper"
        onMouseLeave={() => setOpenId(null)}
      >
        <div className="category-bar-scroll">
          {navCategories.map((cat) => {
            const isSelected = activeId === cat.id;
            const isOpen = openId === cat.id;

            return (
              <div
                key={cat.id}
                className="category-pill-item"
                onMouseEnter={() => setOpenId(cat.id)}
              >
                <button
                  type="button"
                  className={`category-pill-btn ${isSelected ? "active" : ""}`}
                  onClick={() => {
                    setActiveId(cat.id);
                    setOpenId((prev) => (prev === cat.id ? null : cat.id));
                    navigate(cat.path);
                  }}
                >
                  <span>{cat.label}</span>
                  <svg
                    className={`category-chevron ${isOpen ? "open" : ""}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>

        {activeCategory && (
          <div className="category-dropdown-panel">
            <div className="category-dropdown-inner">
              <div className="category-dropdown-header">
                <span className="category-dropdown-title">
                  {activeCategory.label}
                </span>
                <Link
                  to={activeCategory.path}
                  className="category-view-all"
                  onClick={() => {
                    setActiveId(activeCategory.id);
                    setOpenId(null);
                  }}
                >
                  View all
                </Link>
              </div>

              <div className="category-dropdown-grid">
                {activeCategory.items.map((sub) => (
                  <Link
                    key={sub.path}
                    to={sub.path}
                    className="category-dropdown-link"
                    onClick={() => {
                      setActiveId(activeCategory.id);
                      setOpenId(null);
                    }}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;