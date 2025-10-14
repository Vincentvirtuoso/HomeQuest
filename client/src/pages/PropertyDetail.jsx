import React from "react";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import { FaBed, FaBath, FaCar, FaRegFilePdf, FaTag } from "react-icons/fa";
import {
  MdHouse,
  MdHouseSiding,
  MdOutlineSquareFoot,
  MdOutlineTag,
  MdSchool,
} from "react-icons/md";
import {
  LuFile,
  LuPlus,
  LuMinus,
  LuSchool,
  LuHouse,
  LuDoorOpen,
  LuTag,
} from "react-icons/lu";
import Divider from "../components/common/Divider";
import { useCart } from "../context/CartContext";
import { properties } from "../data/properties";
import PropertyOverview from "../section/propertyDetail/PropertyOverview";
import InfoCard from "../components/ui/InfoCard";
import { FiTag } from "react-icons/fi";

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id.toString() === id);

  const { items, addToCart, incrementQuantity, decrementQuantity } = useCart();
  const cartItem = items.find((item) => item.id === property?.id);
  const isInCart = !!cartItem;

  if (!property) return <p className="text-center py-10">Property not found</p>;

  const handleAddToCart = () => {
    addToCart({ ...property, maxUnits: property.units });
  };

  return (
    <section className="min-h-screen bg-gray-50 py-10 px-4 md:px-10">
      {/* ===== HERO IMAGE ===== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full h-[420px] rounded-3xl overflow-hidden shadow-lg"
      >
        <img
          src={`/${property.cover}`}
          alt={property.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold"
          >
            {property.name}
          </motion.h1>
          <p className="text-gray-200 mt-1">{property.location?.address}</p>
        </div>
      </motion.div>

      {/* ===== MAIN GRID ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10">
        {/* ===== LEFT SECTION ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg"
        >
          {/* PRICE + CATEGORY */}
          <div className="flex flex-wrap items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Price</p>
              <p className="text-2xl font-bold text-secondary flex items-center gap-1">
                <LuTag />${property.price.toLocaleString()}
              </p>
            </div>
            <span className="bg-primary text-white text-sm px-4 py-2 rounded-full font-semibold shadow-sm">
              {property.category}
            </span>
          </div>

          <Divider align="left" width="w-24" />

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-gray-700">
            <InfoCard
              icon={FaBed}
              label="Bedrooms"
              value={property.bedrooms}
              direction="column"
              bordered
              size="md"
              color="primary"
            />
            <InfoCard
              icon={FaBath}
              label="Bathrooms"
              value={property.bathrooms}
              direction="column"
              bordered
              size="md"
              color="primary"
            />
            <InfoCard
              icon={FaCar}
              label="Parking"
              value={property.parkingSpaces}
              direction="column"
              bordered
              size="md"
              color="primary"
            />
            <InfoCard
              icon={MdOutlineSquareFoot}
              label="Square Feet"
              value={property.sqFeet.toLocaleString()}
              direction="column"
              bordered
              size="md"
              color="primary"
            />
            {property.units && (
              <InfoCard
                icon={LuDoorOpen}
                label="Units"
                value={property.units}
                direction="column"
                bordered
                size="md"
                color="primary"
              />
            )}
          </div>

          {/* DESCRIPTION */}
          <PropertyOverview overview={property.longDescription} />

          {/* DOCUMENTS */}
          {property.documents?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-8"
            >
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <LuFile className="text-primary" /> Documents
              </h2>
              <ul className="space-y-2">
                {property.documents.map((doc, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-100 transition"
                  >
                    <FaRegFilePdf className="text-red-500" />
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline text-gray-800"
                    >
                      {doc.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </motion.div>

        {/* ===== RIGHT SIDEBAR ===== */}
        <motion.aside
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-6 rounded-2xl shadow-lg flex flex-col justify-between"
        >
          {/* GALLERY */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Gallery</h3>
            <div className="grid grid-cols-3 gap-2">
              {property.gallery.slice(0, 6).map((img, i) => (
                <motion.img
                  key={i}
                  src={`/${img}`}
                  alt={`Gallery ${i}`}
                  className="w-full h-24 object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform"
                  whileHover={{ scale: 1.05 }}
                />
              ))}
            </div>
          </div>

          <Divider align="center" />

          {/* CART SECTION */}
          <div>
            {isInCart ? (
              <div className="flex items-center justify-between border border-secondary rounded-full px-4 py-2 bg-gray-50 mt-4">
                <button
                  onClick={() => decrementQuantity(property.id)}
                  className="p-2 rounded-full bg-secondary text-white hover:bg-secondary/80 transition"
                >
                  <LuMinus size={18} />
                </button>
                <span className="text-gray-700 font-medium">
                  {cartItem.quantity} / {property.units} Units
                </span>
                <button
                  onClick={() => incrementQuantity(property.id)}
                  disabled={cartItem.quantity >= property.units}
                  className={`p-2 rounded-full transition ${
                    cartItem.quantity >= property.units
                      ? "bg-gray-300 cursor-not-allowed"
                      : "bg-secondary text-white hover:bg-secondary/80"
                  }`}
                >
                  <LuPlus size={18} />
                </button>
              </div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={handleAddToCart}
                className="w-full mt-4 bg-secondary text-white py-3 rounded-full text-sm font-semibold hover:bg-secondary/80 transition"
              >
                Add to Cart
              </motion.button>
            )}
          </div>
        </motion.aside>
      </div>
    </section>
  );
};

export default PropertyDetail;
