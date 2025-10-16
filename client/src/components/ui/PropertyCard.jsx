import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuBath,
  LuBed,
  LuCar,
  LuMinus,
  LuPlus,
  LuMapPin,
} from "react-icons/lu";
import { MdOutlineSquareFoot } from "react-icons/md";
import Divider from "../common/Divider";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastManager";
import HighlightText from "../common/HighlightText";
import CartQuantityUpdater from "../common/CartQuantityUpdater";

const PropertyCard = ({ property = {}, query = "" }) => {
  const {
    id,
    name = "Untitled Property",
    price = 0,
    bedrooms = 0,
    bathrooms = 0,
    lease,
    status,
    parkingSpaces = 0,
    sqFeet = 0,
    category = "For Sale",
    cover = "",
    location = {},
    type = "Apartment",
    units = 1,
  } = property;

  const { address = "Address unavailable", city } = location;

  const { items, addToCart, incrementQuantity, decrementQuantity } = useCart();
  const navigate = useNavigate();
  const cartItem = items.find((item) => item.id === id);
  const isInCart = !!cartItem;

  const [imgLoaded, setImgLoaded] = useState(false);

  const { addToast: showToast } = useToast();

  const handleAddToCart = () => {
    addToCart({ ...property, maxUnits: units });
    showToast("Property added to cart 🏠", "success");
  };

  const handleIncrement = () => {
    incrementQuantity(id);
    showToast("Quantity updated ✅", "success");
  };

  const handleDecrement = () => {
    decrementQuantity(id);
    showToast("Removed one unit 🗑️", "warn");
  };

  const handleViewDetails = () => navigate(`/property/${id}/details`);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true }}
      className="relative bg-white rounded-2xl shadow-md overflow-hidden flex flex-col h-full cursor-pointer hover:shadow-2xl transition-all"
    >
      {/* --- Image Section --- */}
      <div className="relative overflow-hidden h-56 bg-gray-100">
        {!imgLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gray-200" />
        )}
        <motion.img
          src={`/${cover}` || "/placeholder-house.jpg"}
          alt={name}
          className="w-full h-full object-cover"
          onLoad={() => setImgLoaded(true)}
          initial={{ scale: 1.1 }}
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <div className="absolute top-3 left-3 flex gap-3">
          <motion.span
            className=" bg-secondary text-white text-xs font-medium px-3 py-1 rounded-full shadow"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {category}
          </motion.span>
          <motion.span
            className=" bg-gray-200 border border-gray-500/30 text-gray-600 text-xs font-medium px-3 py-1 rounded-full shadow"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {type}
          </motion.span>
          <motion.span
            className={`${
              property.status === "Available"
                ? "bg-green-500 text-white"
                : "bg-gray-200 text-white"
            } border border-gray-500/30 text-gray-600 text-xs font-medium px-3 py-1 rounded-full shadow`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {status}
          </motion.span>
        </div>
      </div>

      {/* --- Content --- */}
      <div className="flex flex-col flex-1 px-5 pt-4">
        <p className="text-lg font-semibold text-gray-800 mb-1">
          ${price.toLocaleString()}
        </p>
        <h3 className="text-xl font-bold text-gray-900 hover:text-secondary transition-colors">
          {query ? <HighlightText text={name} query={query} /> : name}
        </h3>

        <p className="text-sm text-gray-500 flex items-center gap-1">
          <LuMapPin className="text-gray-400" />{" "}
          {query ? <HighlightText text={city} query={query} /> : city},{" "}
          {location.state}
        </p>

        <p className="text-sm text-gray-500">{address}</p>

        {/* --- Features --- */}
        <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm mt-3">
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
        </div>
        {/* --- Lease Info --- */}
        {lease && (
          <div className="mt-3 text-xs text-gray-600 flex flex-wrap gap-2">
            <span className="bg-gray-100 px-2 py-1 rounded-md border border-gray-300/50">
              {lease.rentType}
            </span>
            <span className="bg-gray-100 px-2 py-1 rounded-md border border-gray-300/50">
              {lease.duration}
            </span>
            {lease.furnished && (
              <span className="bg-green-50 text-green-700 px-2 py-1 rounded-md border border-green-200">
                Furnished
              </span>
            )}
            {lease.depositRequired && (
              <span className="bg-amber-50 text-amber-700 px-2 py-1 rounded-md border border-amber-200">
                Deposit Required
              </span>
            )}
          </div>
        )}
      </div>

      {/* --- Footer --- */}
      <footer className="p-5 pt-0 mt-auto backdrop-blur-md bg-white/70 border-t border-gray-100">
        <Divider align="center" width="w-full" height="h-0.5" />

        <motion.div
          className="flex items-center justify-between mt-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <CartQuantityUpdater property={property} />

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleViewDetails}
            className="bg-secondary text-white px-4 py-2 rounded-full text-sm font-medium shadow hover:shadow-lg border border-secondary transition"
          >
            Details
          </motion.button>
        </motion.div>
      </footer>
    </motion.div>
  );
};

export default PropertyCard;
