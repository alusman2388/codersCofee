import React from "react";
import { delay, motion, scale } from "motion/react";
import Coffee1 from "../../assets/coffee/coffee1.png";
import Coffee2 from "../../assets/coffee/coffee2.png";
import Coffee3 from "../../assets/coffee/coffee3.png";
const servicesData = [
  {
    id: 1,
    image: Coffee1,
    title: "Black Coffee",
    subtitle:
      "A simple and classic coffee beverage brewing ground coffee beans with added milk or sugar.",
  },
  {
    id: 2,
    image: Coffee2,
    title: "Latte Coffee",
    subtitle:
      "A popular coffee beverage made and steamed milk, often topped with a small amount of foam",
  },
  {
    id: 3,
    image: Coffee3,
    title: "Cold Coffee",
    subtitle:
      "A refreshing coffee drink made by brewing coffee with cold water and serving it over ice.",
  },
];
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2, //increase the duration for smoother animation
      type: "spring",
      stiffness: 120,
      damping: 12,
      delay: index * 0.3, //add delay based on index for staggered animation effect,
      // ease: "easeInOut", //using easeing animation for smoother effect
    },
  }),
};
const containerVariants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
  transition: {
    delay: 0.6,
    staggerChildren: 0.4, //stagger the animation of child elements for better visual effect
  },
};
const headerVariants = {
  hidden: { opacity: 0, y: 100 },
  visible: { opacity: 1, y: 0 },
  transition: {
    type: "spring",
    stiffness: 150,
    damping: 10,
    delay: 0.2,
  },
};
const pvarients = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 10,
      delay: 0.6,
    },
  },
};
const Services = () => {
  return (
    <div className="container my-16 space-y-4">
      {/* Header section */}
      <div className="text-center max-w-lg mx-auto space-y-2">
        <motion.h1
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          className="text-3xl font-bold text-lightGray"
        >
          Fresh and <span className="text-primary">Testy Coffee.</span>
        </motion.h1>
        <motion.p
          variants={pvarients}
          initial="hidden"
          whileInView="visible"
          className="text-sm opacity-50"
        >
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Non labore,
          error vitae corporis sunt necessitatibus similique.
        </motion.p>
      </div>
      {/* Cards section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
      >
        {servicesData.map((service, index) => (
          <motion.div
            key={service.id}
            variants={cardVariants}
            viewport={{ once: true, amount: 0.3 }}
            custom={index}
            className="text-center p-4 space-y-6"
          >
            <img
              src={service.image}
              alt=""
              className="img-shadow2 max-w-[200px] mx-auto hover:scale-110 cursor-pointer duration-300"
            />
            <div className="space-x-4">
              <h1 className="text-2xl font-bold text-primary">
                {service.title}
              </h1>
              <p className="text-darkGray">{service.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Services;
