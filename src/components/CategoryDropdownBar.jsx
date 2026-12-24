import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { navCategories } from "../data/categories";

export default function CategoryDropdownBar() {
  const [openId, setOpenId] = useState(null);
  const [activeId, setActiveId] = useState("groceries");
  const barRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) {
        setOpenId(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const activeCategory = navCategories.find((cat) => cat.id === openId);

  return (
    <div
      ref={barRef}
      className="relative w-full border-t border-slate-200 bg-white"
      onMouseLeave={() => setOpenId(null)}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2.5 no-scrollbar">
        {navCategories.map((cat) => {
          const isSelected = activeId === cat.id;
          const isOpen = openId === cat.id;

          return (
            <div
              key={cat.id}
              className="relative shrink-0"
              onMouseEnter={() => setOpenId(cat.id)}
            >
              <button
                type="button"
                onClick={() => {
                  setActiveId(cat.id);
                  setOpenId((prev) => (prev === cat.id ? null : cat.id));
                  navigate(cat.path);
                }}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  isSelected
                    ? "bg-[#008ECC] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <span>{cat.label}</span>
                <svg
                  className={`h-4 w-4 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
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
        <div className="absolute left-0 right-0 z-40 border-y border-slate-200 bg-white shadow-md">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {activeCategory.label}
              </span>
              <Link
                to={activeCategory.path}
                onClick={() => {
                  setActiveId(activeCategory.id);
                  setOpenId(null);
                }}
                className="text-xs font-medium text-[#008ECC] hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {activeCategory.items.map((sub) => (
                <Link
                  key={sub.path}
                  to={sub.path}
                  onClick={() => {
                    setActiveId(activeCategory.id);
                    setOpenId(null);
                  }}
                  className="rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-sky-50 hover:text-[#008ECC]"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}