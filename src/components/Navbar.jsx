"use client";
import { useEffect, useState } from "react";
import { Menu, X, BarChart3 } from "lucide-react";
import Link from "next/link";
 

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Home",  path: "/" },
    { name: "Products",  path: "/products" },
    { name: "About",  path: "/about" },
  ];

  // lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-4">
        <nav className="bg-white shadow-md rounded-full px-5 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <BarChart3 className="text-gray-700" size={36} />
            <span className="hidden sm:inline font-semibold text-gray-800">Brand</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="text-gray-700 hover:text-black transition font-medium"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="md:hidden bg-gray-900 text-white p-2 rounded-md"
          >
            <Menu size={20} />
          </button>
        </nav>
      </div>

      {/* Mobile Slide-in Panel + Backdrop */}
      {/* Backdrop */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-60 transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setOpen(false)}
        style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
      />

      {/* Panel */}
      <aside
        className={`fixed top-0 right-0 z-70 h-full w-72 max-w-[85vw] bg-white shadow-2xl transform transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="p-5 h-full flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
              <BarChart3 className="text-gray-700" size={30} />
              <span className="font-semibold text-gray-800">Brand</span>
            </Link>

            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="text-gray-700 hover:text-black"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 flex flex-col gap-4">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                onClick={() => setOpen(false)}
                className="block text-lg font-medium text-gray-800 px-2 py-2 rounded hover:bg-gray-100 transition"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-4">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block w-full text-center bg-black text-white py-2 rounded-lg font-medium hover:bg-gray-900 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}