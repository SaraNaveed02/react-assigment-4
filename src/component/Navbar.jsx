import React, { useState } from "react";
import Button from "./button";
import Logo from "../assets/logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <img src={Logo} alt="Logo" className="h-8 w-auto" />

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          <a className="hover:text-teal-600">Features</a>
          <a className="hover:text-teal-600">Pricing</a>
          <a className="hover:text-teal-600">Testimonials</a>
          <a className="hover:text-teal-600">Resources</a>
        </div>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center gap-6">
          <a className="hover:text-teal-600">Company</a>
          <a className="hover:text-teal-600">Contact</a>
          <Button variant="outline">Login</Button>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-6 space-y-4 font-medium text-gray-600">
          <a className="block hover:text-teal-600">Features</a>
          <a className="block hover:text-teal-600">Pricing</a>
          <a className="block hover:text-teal-600">Testimonials</a>
          <a className="block hover:text-teal-600">Resources</a>
          <a className="block hover:text-teal-600">Company</a>
          <a className="block hover:text-teal-600">Contact</a>

          <Button variant="outline" className="w-full">
            Login
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
