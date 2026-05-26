import React, { useState } from "react";
import BgImage from "../../assets/bg-slate.png";
import BlackCoffee from "../../assets/black.png";
import Navbar from "../Navbar/Navbar";
import { delay, motion } from "motion/react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import Services from "../Services/Services";

const bgImage = {
  backgroundImage: `url(${BgImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroudRepeat: "no-repeat",
};
const headingvarients = {
  hidden: { opacity: 0, y: -100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      delay: 0.6,
    },
  },
};
const firstTextvarients = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      delay: 1,
    },
  },
};
const heroImgvarients = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      delay: 0.4,
    },
  },
};
const orangeCirclevarients = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      delay: 0.8,
    },
  },
};
const BigTextvarients = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      delay: 0.8,
    },
  },
};

const Hero = () => {
  const [sidebar, setSidebar] = useState(false);
  return (
    <main style={bgImage}>
      <section className="relavtive min-h-187.5 w-full">
        <div className="container">
          {/* nav section */}
          <Navbar sidebar={sidebar} setSidebar={setSidebar} />
          {/* hero section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center min-h-[850px]">
            {/* text content section */}
            <div className="text-lightOrange mt-[100px] md:mt-0 p-4 space-y-28">
              <motion.h1
                variants={headingvarients}
                initial="hidden"
                whileInView="visible"
                className="text-7xl font-bold leading-tight ml-14"
              >
                Black Tumbler
              </motion.h1>
              <motion.div
                variants={firstTextvarients}
                initial="hidden"
                whileInView="visible"
                className="relative"
              >
                <div className="relative z-10 space-y-4">
                  <h1 className="text-2xl">Black lifestyle lovers,</h1>
                  <h1 className="text-sm opacity-55 leading-loose">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Autem doloribus dolor repellendus. Minima at culpa tempore
                    veritatis omnis ex maxime deserunt animi cum quam corrupti
                    repudiandae, laboriosam, ut blanditiis tenetur.
                  </h1>
                </div>
                <div className="absolute -top-6 -left-5 w-[250px] h-[210px] bg-gray-700/25"></div>
              </motion.div>
            </div>

            {/* hero image section  */}
            <div className="relative">
              <motion.img
                src={BlackCoffee}
                alt=""
                className="relative z-40 h-[400px] md:h-[700px] img-shadow"
                variants={heroImgvarients}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              />
              {/* orange circle ring */}
              <motion.div
                className="h-[100px] w-[100px] absolute top-12 right-[-25px] border-15 md:h-[180px] md:w-[180px] md:top-24 md:-right-13 rounded-full border-primary md:border-20 z-10"
                variants={orangeCirclevarients}
                initial="hidden"
                whileInView="visible"
                viewport={{ amount: 0.1 }}
              ></motion.div>
              {/* Big text section */}
              <motion.div
                className="absolute -top-10 left-[200px] z-[1]"
                variants={BigTextvarients}
                initial="hidden"
                whileInView="visible"
              >
                <h1 className="text-[140px] scale-150 font-bold text-darkGray/40 leading-none">
                  Black Tumbler
                </h1>
              </motion.div>
            </div>
            {/* third div section */}
            <div className="hidden lg:block">
              <motion.div
                variants={firstTextvarients}
                initial="hidden"
                whileInView="visible"
                className="text-lightOrange mt-[100px] md:mt-0 p-4 space-y-28"
              >
                <h1 className="opacity-0 text-7xl font-bold leading-tight ml-14">
                  Black Tumbler
                </h1>
                <div className="relative">
                  <div className="relative z-10 space-y-4">
                    <h1 className="text-2xl">Black Tumbler,</h1>
                    <h1 className="text-sm opacity-55 leading-loose">
                      Lorem ipsum dolor sit amet consectetur quam corrupti
                      repudiandae, laboriosam, ut blanditiis tenetur.
                    </h1>
                  </div>
                  <div className="absolute -top-6 -right-10 w-[250px] h-[210px] bg-darkGray/50"></div>
                </div>
              </motion.div>
            </div>
            <div></div>
          </div>
        </div>
        {/* side menu section */}
        {sidebar && (
          <motion.div
            initial={{ x: "100%" }}
            whileInView={{ x: 0 }}
            className="absolute top-0 right-0 w-[90px] h-full bg-gradient-to-b from-primary/80 to-priaryDark/80 backdrop-blur-sm z-40 "
          >
            <div className="w-full h-full flex justify-center items-center">
              <div className="flex flex-col justify-center items-center gap-6 text-white">
                {/* line */}
                <div className="w-[1px] h-[70px] bg-white"></div>
                {/* socalmedia icons */}
                <div className="inline-block p-2 rounded-full cursor-pointer border border-white">
                  <FaFacebook className="text-white" />
                </div>
                <div className="inline-block p-2 rounded-full cursor-pointer border border-white">
                  <FaTwitter className="text-white" />
                </div>
                <div className="inline-block p-2 rounded-full cursor-pointer border border-white">
                  <FaInstagram className="text-white" />
                </div>
                {/* line */}
                <div className="w-[1px] h-[70px] bg-white"></div>
              </div>
            </div>
          </motion.div>
        )}
      </section>
    </main>
  );
};

export default Hero;
