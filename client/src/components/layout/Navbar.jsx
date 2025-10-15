import React, { useState } from "react";
import { FiMenu, FiSearch, FiShoppingCart } from "react-icons/fi";
import { useScrollTracker } from "../../hooks/useScrollTracker";
import logo from "/images/logo.png";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import MiniCartDrawer from "../../section/cart/MiniCartDrawer";

const Navbar = () => {
  const { scrollY } = useScrollTracker();
  const isScrolled = scrollY > 55;
  const { items } = useCart();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <nav
      className={`flex items-center justify-between p-3 fixed top-0 left-0 w-full transition-all duration-400 z-50 ${
        isScrolled
          ? "bg-white shadow-md text-black"
          : "bg-transparent text-white"
      }`}
    >
      <div
        className={`font-semibold text-xl flex items-center cursor-pointer`}
        onClick={() => navigate("/")}
      >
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
        <div className="flex items-center h-10 w-10 bg-white/10 justify-center rounded-full -mr-3">
          <FiSearch className="text-xl cursor-pointer" />
        </div>
        <div
          className="flex relative h-10 w-10 items-center justify-center"
          onClick={() => setDrawerOpen(true)}
        >
          <span className="absolute right-1 top-0.5 h-4 w-4 bg-primary flex items-center justify-center text-xs text-black rounded-full">
            {items?.length || 0}
          </span>
          <FiShoppingCart />
        </div>
        <FiMenu className="text-xl cursor-pointer" />
      </div>
      <MiniCartDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        cart={items}
      />
    </nav>
  );
};

export default Navbar;
