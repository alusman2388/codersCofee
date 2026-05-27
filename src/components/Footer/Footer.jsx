import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaGoogle,
  FaPhone,
  FaTelegram,
  FaInstagram,
} from "react-icons/fa";
import { FaMapLocation } from "react-icons/fa6";
import CreditCard from "../../assets/website/credit-cards.webp";
import { delay, motion } from "motion/react";

const aboutVariants = {
  hidden: { opacity: 0, y: 100 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.4, duration: 0.5 },
  }),
};
const Footer = () => {
  return (
    <div className="bg-gradient-to-r from-primary to-primaryDark pt-12 pb-8 text-white">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 ">
          {/* Company Info section */}
          <motion.div
            className="space-y-6"
            variants={aboutVariants}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true, amount: 0.5 }}
          >
            <h1 className="text-3xl font-bold uppercase">Coders Brew</h1>
            <p className="text-sm max-w-[300px]">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nisi
              quidem recusandae iure vitae facere doloremque cupiditate ipsum
              placeat, provident, ab vero. Minima doloribus laudantium suscipit
              cupiditate ut? Quasi, quibusdam fugit.
            </p>
            <div>
              <p className="flex items-center gap-2">
                <FaPhone /> +91 9934567890
              </p>
              <p className="flex items-center gap-2 mt-2">
                <FaMapLocation /> Bangalore, Karnataka
              </p>
            </div>
          </motion.div>
          {/* Footer Links section */}
          <motion.div
            className="space-y-6"
            variants={aboutVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            custom={1}
          >
            <h1 className="text-3xl font-bold ">Quick Links</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* first column section */}
              <div>
                <ul className="space-y-2">
                  <li>Home</li>
                  <li>About Us</li>
                  <li>Contact us</li>
                  <li>Privacy policy</li>
                </ul>
              </div>

              {/* Second column section */}
              <div>
                <ul className="space-y-2">
                  <li>Terms of service</li>
                  <li>Refund policy</li>
                  <li>Support</li>
                  <li>FAQs</li>
                </ul>
              </div>
            </div>
          </motion.div>
          {/* social media links section */}
          <motion.div
            className="space-y-6"
            variants={aboutVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            custom={2}
          >
            <h1 className="text-3xl font-bold ">Follow Us</h1>
            <div className="flex items-center gap-4">
              <FaFacebook className="text-2xl hover:scale-150 duration-300" />
              <FaTwitter className="text-2xl hover:scale-150 duration-300" />
              <FaGoogle className="text-2xl hover:scale-150 duration-300" />
              <FaTelegram className="text-2xl hover:scale-150 duration-300" />
              <FaInstagram className="text-2xl hover:scale-150 duration-300" />
            </div>
            <div>
              <h1 className="text-xl font-semibold mb-2">Payment Methods</h1>
              <img src={CreditCard} alt="Credit Cards" className="w-[80%]" />
            </div>
          </motion.div>
        </div>
        {/* copyright section */}
        <div className="text-center mt-8 pt-8 border-t-2 ">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Coders Brew by UsmanTech.in . All
            rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
