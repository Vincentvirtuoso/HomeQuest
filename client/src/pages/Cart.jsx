import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiHeart, FiTrash2 } from "react-icons/fi";
import SectionTitle from "../components/common/SectionTitle";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastManager";

const CartPage = () => {
  const {
    items: cart,
    savedForLater,
    subtotal,
    total,
    discount,
    coupon,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
    saveForLater,
    restoreToCart,
    applyCoupon,
    clearCoupon,
  } = useCart();

  const { addToast: showToast } = useToast();

  const [couponCode, setCouponCode] = useState("");

  const updateQty = (id, delta, item) => {
    if (delta > 0) {
      incrementQuantity(id);
      if (item.quantity >= item.maxUnits) {
        showToast("Max quantity reached", "error");
      } else {
        showToast("Increased quantity", "success");
      }
    } else {
      decrementQuantity(id);
      showToast("Decreased quantity", "info");
    }
  };

  const removeItem = (id) => {
    const item = cart.find((i) => i.id === id);
    removeFromCart(id);
    showToast(`Removed ${item?.name}`, "error");
  };

  const handleSaveForLater = (id) => {
    saveForLater(id);
    showToast("Moved to Saved for Later", "info");
  };

  const handleRestoreToCart = (id) => {
    restoreToCart(id);
    showToast("Restored to Cart", "success");
  };

  const handleApplyCoupon = () => {
    applyCoupon(couponCode);
    if (couponCode.toUpperCase() === coupon) {
      showToast("Coupon Applied 🎉", "success");
    } else {
      showToast("Invalid Coupon Code", "error");
    }
    setCouponCode("");
  };

  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[300px] flex items-center justify-center bg-secondary/90 text-white overflow-hidden">
        <motion.img
          src="/images/hero.jpeg"
          alt="Cart Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        <SectionTitle
          title="Your Cart"
          subtitle="Review your selections"
          className="z-10"
        />
      </section>

      {/* Cart Section */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl font-bold mb-8"
        >
          Your Cart
        </motion.h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* CART LIST */}
          <motion.div
            layout
            className="md:col-span-2 bg-white shadow rounded-xl p-4 space-y-4"
          >
            <AnimatePresence>
              {cart.length ? (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center justify-between border-b border-gray-500/20 pb-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.cover}
                        alt={item.name}
                        className="w-20 h-20 rounded-md object-cover"
                      />
                      <div>
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-gray-500">
                          &#8358;{item.price.toLocaleString()}
                        </p>
                        <div className="flex items-center mt-2 space-x-3">
                          <button
                            onClick={() => updateQty(item.id, -1, item)}
                            className="px-2 py-1 border rounded hover:bg-gray-100"
                          >
                            -
                          </button>
                          <span>
                            {item.quantity} / {item.maxUnits || 1}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, 1, item)}
                            className="px-2 py-1 border rounded hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end">
                      <p className="font-semibold">
                        &#8358;{(item.price * item.quantity).toLocaleString()}
                      </p>
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => handleSaveForLater(item.id)}
                          className="text-secondary hover:text-secondary"
                        >
                          <FiHeart size={18} />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <p className="text-center text-gray-500 py-10">
                  Your cart is empty 🛒
                </p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* SUMMARY */}
          <div className="bg-white shadow rounded-xl p-6 h-fit">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2">
              <p>Subtotal</p>
              <p>&#8358;{subtotal.toLocaleString()}</p>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600 mb-2">
                <p>Discount</p>
                <p>-{discount}%</p>
              </div>
            )}
            <div className="flex justify-between font-semibold text-lg border-t border-gray-500/20 pt-3">
              <p>Total</p>
              <p>&#8358;{total.toLocaleString()}</p>
            </div>

            <div className="mt-4">
              <input
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Enter coupon code"
                className="w-full border px-3 py-2 rounded mb-3 focus:outline-none focus:ring focus:ring-blue-100"
              />
              <button
                onClick={handleApplyCoupon}
                className="w-full bg-primary hover:bg-primary/80 py-2 rounded-lg font-medium"
              >
                Apply Coupon
              </button>
              {coupon && (
                <button
                  onClick={clearCoupon}
                  className="w-full mt-2 text-sm text-gray-500 hover:text-red-500"
                >
                  Remove Coupon ({coupon})
                </button>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                showToast(
                  "Order recieved, you will receive an email soon.",
                  "success"
                )
              }
              className="w-full mt-6 border-2 border-secondary bg-secondary hover:bg-transparent hover:text-secondary text-white py-3 rounded-lg font-semibold shadow-md"
            >
              Proceed to Checkout
            </motion.button>
          </div>
        </div>

        {/* SAVED FOR LATER */}
        {savedForLater.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white shadow rounded-xl p-6 mt-10"
          >
            <h2 className="text-xl font-semibold mb-4">Saved for Later</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {savedForLater.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.03 }}
                  className="border rounded-lg p-4 shadow-sm"
                >
                  <img
                    src={item.cover}
                    alt={item.name}
                    className="w-full h-40 object-cover rounded-md mb-3"
                  />
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-gray-500 mb-2">
                    ${item.price.toLocaleString()}
                  </p>
                  <button
                    onClick={() => handleRestoreToCart(item.id)}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md"
                  >
                    Move Back to Cart
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
