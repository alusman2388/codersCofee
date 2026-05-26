import React from "react";
import { IoMenu } from "react-icons/io5";
import { motion } from "motion/react";
const navVariants = {
  hidden: { opacity: 0, y: -100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      delay: 0.2,
    },
  },
};
const Navbar = ({ sidebar, setSidebar }) => {
  return (
    <nav className="absolute top-0 left-0 w-full pt-10 text-white z-[999]">
      <div className="container">
        <motion.div
          className="flex justify-between items-center"
          variants={navVariants}
          initial="hidden"
          animate="visible"
        >
          {/* logo section */}
          <motion.h1 className="text-2xl font-semibold uppercase">
            <span className="text-primary">Coders</span> Coffee.
          </motion.h1>
          {/* Hamburger menu section */}
          <motion.div
            variants={navVariants}
            initial="hidden"
            animate="visible"
            onClick={() => setSidebar(!sidebar)}
          >
            <IoMenu className="text-2xl cursor-pointer" />
          </motion.div>
        </motion.div>
      </div>
    </nav>
  );
};

export default Navbar;
