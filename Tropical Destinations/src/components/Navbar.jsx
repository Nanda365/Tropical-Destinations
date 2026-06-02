import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Schedule", path: "/schedule" },
    { name: "Membership", path: "/membership" },
    { name: "Pricing", path: "/pricing" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex items-center justify-between h-[70px]">
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden p-2 text-gray-900"
            >
              <Menu size={24} />
            </button>

            <Link
              to="/"
              className="text-2xl font-bold text-gray-900 md:flex-shrink-0"
            >
              Tropical
            </Link>

            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-sm font-medium text-gray-900 hover:text-green-600 transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-medium hover:opacity-90 transition">
              Explore
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[100] md:hidden transition-all duration-300 ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        <div
          onClick={() => setIsOpen(false)}
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`absolute top-0 left-0 h-full w-[280px] bg-white shadow-2xl transition-transform duration-300 ease-in-out flex flex-col ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 py-5 border-b">
            <h2 className="text-xl font-bold">Tropical</h2>

            <button onClick={() => setIsOpen(false)} className="text-gray-600">
              <X size={24} />
            </button>
          </div>

          <div className="flex flex-col px-5 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="py-4 text-lg font-medium text-gray-800 border-b border-gray-100 hover:text-green-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-auto p-5">
            <button className="w-full bg-black text-white py-3 rounded-full font-medium hover:opacity-90 transition">
              Explore
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default React.memo(Navbar);
