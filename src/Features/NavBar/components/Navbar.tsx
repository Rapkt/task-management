
"use client";

import Link from "next/link";
import { FiMenu, FiArrowUpRight } from "react-icons/fi";

const Navbar = () => {
  return (
    <nav className="w-full bg-white border-b border-gray-100">
      <div className="w-11/12 mx-auto px-6 py-4 flex items-center justify-between">

        <Link href="/" className="text-2xl font-bold tracking-tight text-gray-900">
          Task Management
        </Link>

        <div className="hidden md:flex items-center gap-9">
          <Link href="/" className="text-sm font-medium text-gray-900 hover:text-blue-600 transition">
            Home
          </Link>
          <Link href="/about" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition">
            About
          </Link>
          <Link href="/services" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition">
            Services
          </Link>
          <Link href="/contact" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden sm:flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-blue-600 transition"
          >
            Let{"'"}s Talk
            <FiArrowUpRight size={16} />
          </Link>

          <button className="md:hidden text-2xl text-gray-800">
            <FiMenu />
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
