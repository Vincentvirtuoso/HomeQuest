import React from "react";
import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { motion } from "framer-motion";

const Footer = ({
  logo,
  companyName = "HomeQuest",
  companyNumber = "RC 2890153",
  tagline = "Building Trust, One Home at a Time.",
  address = "Plot 42, Admiralty Way, Lekki Phase 1, Lagos, Nigeria",
  phone = "+234 810 234 5678",
  email = "support@affilhomes.com",
  socials = [
    { icon: <FaFacebookF />, href: "https://facebook.com" },
    { icon: <FaLinkedinIn />, href: "https://linkedin.com" },
    { icon: <FaYoutube />, href: "https://youtube.com" },
  ],
  navLinks = [
    { label: "Home", href: "/" },
    { label: "Properties", href: "/properties" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
}) => {
  return (
    <footer className="mt-auto bg-gray-950 text-gray-300 pt-12 pb-6 px-4 rounded-t-3xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 xl:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-10">
        {/* Brand Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center space-x-2">
            {logo && (
              <img
                src={logo}
                alt="logo"
                className="h-10 w-auto object-contain"
              />
            )}
            <h3 className="text-xl font-semibold text-white">{companyName}</h3>
          </div>
          <p className="text-sm mt-3 text-gray-400">{tagline}</p>
          <p className="text-xs mt-1 text-gray-500">{companyNumber}</p>

          {/* Socials */}
          <div className="flex space-x-4 mt-5">
            {socials.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-800 hover:bg-primary text-white transition"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h4 className="text-white font-semibold text-lg mb-3">Quick Links</h4>
          <ul className="space-y-2">
            {navLinks.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  className="hover:text-primary transition text-sm font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h4 className="text-white font-semibold text-lg mb-3">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start space-x-3">
              <FiMapPin className="mt-1 text-primary" />
              <span>{address}</span>
            </li>
            <li className="flex items-center space-x-3">
              <FiPhone className="text-primary" />
              <a
                href={`tel:${phone}`}
                className="hover:text-primary transition"
              >
                {phone}
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <FiMail className="text-primary" />
              <a
                href={`mailto:${email}`}
                className="hover:text-primary transition"
              >
                {email}
              </a>
            </li>
          </ul>
          <button
            onClick={() =>
              window.open(
                "https://maps.google.com/?q=" + encodeURIComponent(address)
              )
            }
            className="mt-4 inline-flex items-center px-4 py-2 text-sm font-semibold rounded-lg border border-primary text-primary hover:bg-primary hover:text-black transition"
          >
            <FiMapPin className="mr-2" />
            See on Map
          </button>
        </motion.div>

        {/* Newsletter / CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="text-white font-semibold text-lg mb-3">
            Stay Updated
          </h4>
          <p className="text-sm text-gray-400 mb-3">
            Subscribe to our newsletter to receive property updates and
            exclusive offers.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center space-x-2"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-3 py-2 text-sm rounded-md bg-gray-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <button
              type="submit"
              className="px-4 py-2 text-sm font-semibold rounded-md bg-primary text-black hover:opacity-90 transition"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 mt-10 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} {companyName}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
