import React from "react";
import WorldMap from "../../assets/world-map.png";
import { motion } from "motion/react";
const whereToBuyVariants = {
  hidden: { opacity: 0, y: 100 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      delay: index * 0.2,
    },
  }),
};

const WhereToBuy = () => {
  return (
    <div className="container my-36">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 place-items-center">
        {/* form section */}
        <div className="space-y-8">
          <motion.h1
            variants={whereToBuyVariants}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true, amount: 0.3 }}
            className="text-4xl font-bold text-darkGray font-serif"
          >
            Buy our products from anywhere
          </motion.h1>
          <motion.div
            variants={whereToBuyVariants}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true, amount: 0.3 }}
            className="flex items-center gap-4 "
          >
            <input
              type="text"
              placeholder="Name"
              className="input-style w-full lg:w-[150px]"
            />
            <input
              type="email"
              placeholder="Email"
              className="input-style w-full"
            />
          </motion.div>
          <motion.div
            variants={whereToBuyVariants}
            initial="hidden"
            whileInView="visible"
            custom={2}
            viewport={{ once: true, amount: 0.3 }}
            className="flex items-center gap-4 "
          >
            <input
              type="text"
              placeholder="Country"
              className="input-style w-full "
            />
            <input
              type="text"
              placeholder="Zipcode"
              className="input-style w-full"
            />
          </motion.div>
          <motion.button
            variants={whereToBuyVariants}
            initial="hidden"
            whileInView="visible"
            custom={3}
            viewport={{ once: true, amount: 0.3 }}
            className="primary-btn w-full"
          >
            Order now
          </motion.button>
        </div>
        {/* World map section */}
        <div className="col-span-2">
          <motion.img
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: 1,
            }}
            src={WorldMap}
            alt=""
            className="w-full sm:w-[500px] mx-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default WhereToBuy;
