import Link from "next/link";
import React from "react";

function Navigation() {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600">MySite</h1>

      <div className="space-x-6">
        <Link
          href="/"
          className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
        >
          Home
        </Link>
        <Link
          href="/about"
          className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
        >
          About
        </Link>
        <Link
          href="/contact"
          className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navigation;
