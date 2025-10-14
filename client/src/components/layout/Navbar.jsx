import React from "react";
import { FiMenu, FiSearch } from "react-icons/fi";
import { useScrollTracker } from "../../hooks/useScrollTracker";
import logo from "/images/logo.png";

const Navbar = () => {
  const { scrollY } = useScrollTracker();
  const isScrolled = scrollY > 55;

  return (
    <nav
      className={`flex items-center justify-between p-3 fixed top-0 left-0 w-full transition-all duration-400 z-50 ${
        isScrolled
          ? "bg-white shadow-md text-black"
          : "bg-transparent text-white"
      }`}
    >
      <div className={`font-semibold text-xl flex items-center`}>
        <div className={`p-2 rounded-full ${isScrolled ? "bg-secondary" : ""}`}>
          <img
            alt="Home Quest"
            src={logo}
            className="w-6 h-6 lg:h-10 lg:w-10"
          />
        </div>
        <span className="ml-1">HomeQuest</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center h-10 w-10 bg-white/10 justify-center rounded-full">
          <FiSearch className="text-xl cursor-pointer" />
        </div>
        <FiMenu className="text-xl cursor-pointer" />
      </div>
    </nav>
  );
};

export default Navbar;
