import React from "react";
import { motion } from "framer-motion";
import { FaBed, FaBath, FaCar } from "react-icons/fa";
import { MdOutlineSquareFoot } from "react-icons/md";

const PropertyCard = ({ property = {} }) => {
  const {
    name = "",
    price = 0,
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
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition-all"
    >
      {/* Image Section */}
      <div className="relative overflow-hidden">
        <motion.img
          src={cover}
          alt={name}
          className="w-full h-56 object-cover"
          initial={{ scale: 1.1 }}
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <motion.span
          className="absolute top-3 left-3 bg-primary text-white text-sm font-medium px-3 py-1 rounded-full shadow-md"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {category}
        </motion.span>
      </div>

      {/* Content Section */}
      <motion.div
        className="p-5 flex flex-col gap-3"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {/* Price */}
        <div>
          <p className="text-sm text-gray-500">Price</p>
          <motion.p
            className="text-lg font-bold text-primary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            ${price.toLocaleString()}
          </motion.p>
        </div>

        {/* Name & Address */}
        <motion.h3
          className="text-xl font-semibold text-gray-900 truncate"
          whileHover={{ color: "#25aff3" }}
        >
          {name}
        </motion.h3>
        <p className="text-sm text-gray-500 truncate">{address}</p>

        {/* Stats */}
        <motion.div
          className="flex flex-wrap items-center gap-4 text-gray-600 text-sm mt-2"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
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
        </motion.div>

        {/* Buttons */}
        <motion.div
          className="border-t mt-4 pt-4 flex items-center justify-between"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 rounded-full border border-secondary text-secondary font-medium hover:bg-secondary hover:text-white transition"
          >
            Buy Now
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-secondary text-white px-4 py-2 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition"
          >
            View Details
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default PropertyCard;
