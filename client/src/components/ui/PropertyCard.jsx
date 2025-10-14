import React from "react";
import { motion } from "framer-motion";
import { FaBed, FaBath, FaCar } from "react-icons/fa";
import { MdOutlineSquareFoot } from "react-icons/md";

const PropertyCard = ({ property = {} }) => {
  const {
    name = "",
    description = "",
    price = "",
    bedrooms = 0,
    bathrooms = 0,
    parkingSpaces = 0,
    sqFeet = 0,
    category = "For Sale",
    cover = "",
    location = {},
    type = "Apartment",
  } = property;

  const { address = "" } = location;

  return (
    <motion.div
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-all"
    >
      {/* Image */}
      <div className="relative">
        <img
          src={cover}
          alt={name}
          className="w-full h-56 object-cover transition-transform duration-500 hover:scale-105"
        />
        <span className="absolute top-3 left-3 bg-primary text-white text-sm font-medium px-3 py-1 rounded-full shadow-md">
          {category}
        </span>
      </div>

      {/* Details */}
      <div className="p-4 flex flex-col gap-2">
        <div>
          <p className="text-sm text-gray-500">Price</p>
          <p className="text-lg font-semibold text-primary">
            ${price.toLocaleString()}
          </p>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 truncate">{name}</h3>
        <p className="text-sm text-gray-500 truncate">{address}</p>

        <div className="flex items-center gap-4 text-gray-600 text-sm mt-2">
          <div className="flex items-center gap-1">
            <FaBed className="text-primary" /> {bedrooms} Beds
          </div>
          <div className="flex items-center gap-1">
            <FaBath className="text-primary" /> {bathrooms} Baths
          </div>
          <div className="flex items-center gap-1">
            <FaCar className="text-primary" /> {parkingSpaces} Parking
          </div>
          <div className="flex items-center gap-1">
            <MdOutlineSquareFoot className="text-primary" />{" "}
            {sqFeet.toLocaleString()} sqft
          </div>
        </div>

        <div className="border-t mt-3 pt-3 flex items-center justify-between">
          <button className="px-4 py-2 rounded-full">Buy Now</button>
          <button className="bg-primary text-white px-4 py-2 rounded-full text-sm hover:bg-primary/80 transition">
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
