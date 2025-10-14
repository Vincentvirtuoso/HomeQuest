import React from "react";
import { motion } from "framer-motion";
import { LuBath, LuBed, LuCar, LuMinus, LuPlus } from "react-icons/lu";
import { MdOutlineSquareFoot } from "react-icons/md";
import Divider from "../common/Divider";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

const PropertyCard = ({ property = {} }) => {
  const {
    name = "Untitled Property",
    price = 0,
    bedrooms = 0,
    bathrooms = 0,
    parkingSpaces = 0,
    sqFeet = 0,
    category = "For Sale",
    cover = "",
    location = {},
    type = "Apartment",
    id,
    units = 1,
  } = property;

  const { address = "Address unavailable" } = location;

  const { items, addToCart, incrementQuantity, decrementQuantity } = useCart();
  const navigate = useNavigate();

  const cartItem = items.find((item) => item.id === id);
  const isInCart = !!cartItem;

  const handleAddToCart = () => addToCart({ ...property, maxUnits: units });
  const handleViewDetails = () => {
    navigate(`property/${id}/details`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-full cursor-pointer hover:shadow-2xl transition-all"
    >
      {/* --- IMAGE --- */}
      <div className="relative overflow-hidden">
        <motion.img
          src={cover || "/placeholder-house.jpg"}
          alt={name}
          className="w-full h-56 object-cover"
          initial={{ scale: 1.1 }}
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />

        <motion.span
          className="absolute top-3 left-3 bg-primary text-xs font-medium px-3 py-1 rounded-full shadow"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {category}
        </motion.span>
      </div>

      {/* --- CONTENT --- */}
      <div className="flex flex-col flex-1 px-5 pt-4">
        {/* Price */}
        <motion.p
          className="text-lg font-semibold mb-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          ${price.toLocaleString()}
        </motion.p>

        {/* Info */}
        <motion.div
          className="flex flex-col gap-1 flex-1 min-h-[50px]"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <motion.h3 className="text-xl font-bold text-gray-900 leading-tight hover:text-primary transition-colors">
            {name}
          </motion.h3>
          <p className="text-sm text-gray-500">{address}</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex flex-wrap items-center gap-4 text-gray-600 text-sm mt-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-1">
            <LuBed className="w-4 h-4" /> {bedrooms} Beds
          </div>
          <div className="flex items-center gap-1">
            <LuBath className="w-4 h-4" /> {bathrooms} Baths
          </div>
          <div className="flex items-center gap-1">
            <LuCar className="w-4 h-4" /> {parkingSpaces} Parking
          </div>
          <div className="flex items-center gap-1">
            <MdOutlineSquareFoot className="w-4 h-4" />{" "}
            {sqFeet.toLocaleString()} sq. ft.
          </div>
        </motion.div>
      </div>

      {/* --- FOOTER --- */}
      <footer className="p-5 pt-0 mt-auto">
        <Divider align="center" width="w-full" height="h-0.5" />
        <motion.div
          className="flex items-center justify-between"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {isInCart ? (
            <motion.div
              layout
              className="flex items-center justify-between px-1 py-1 border border-secondary rounded-full bg-gray-50 gap-2"
            >
              <button
                onClick={() => decrementQuantity(id)}
                className="p-2 rounded-full bg-secondary text-white hover:bg-secondary/80 transition"
              >
                <LuMinus size={18} />
              </button>

              <div className="text-sm font-semibold text-gray-700">
                {cartItem.quantity} / {units} Units
              </div>

              <button
                onClick={() => incrementQuantity(id)}
                disabled={cartItem.quantity >= units}
                className={`p-2 rounded-full transition ${
                  cartItem.quantity >= units
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-secondary text-white hover:bg-secondary/80"
                }`}
              >
                <LuPlus size={18} />
              </button>
            </motion.div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={handleAddToCart}
              className="px-4 py-2 rounded-full border border-secondary text-secondary font-medium hover:bg-secondary hover:text-white transition flex gap-2 items-center"
            >
              <LuPlus /> Add to cart
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={handleViewDetails}
            className="bg-secondary text-white px-4 py-2 rounded-full text-sm font-medium shadow hover:shadow-lg border border-secondary transition"
          >
            View Details
          </motion.button>
        </motion.div>
      </footer>
    </motion.div>
  );
};

export default PropertyCard;
