import React from "react";
import bannerImage from "../../assets/coffee-cover.jpg";
import AppStoreImg from "../../assets/website/app_store.png";
import PlayStoreImg from "../../assets/website/play_store.png";
import { motion } from "motion/react";
const BannerStyle = {
  backgroundImage: `url(${bannerImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  height: "100%",
  width: "100%",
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
      delay: 0.4,
    },
  },
};
const textvarients = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      delay: 0.6,
    },
  },
};
const imagevarients = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      delay: 0.4,
    },
  },
};
const AppBanner = () => {
  return (
    <div className="container my-14">
      <div
        style={BannerStyle}
        className="sm:min-h-[400px] sm:flex sm:justify-end sm:items-center rounded-2xl"
      >
        <div>
          <div className="space-y-6 max-w-xl mx-auto">
            <motion.h1
              variants={headingvarients}
              initial="hidden"
              whileInView="visible"
              className="text-2xl font-semibold text-center sm:text-4xl sm:font-semibold"
            >
              Download the app
            </motion.h1>
            <motion.p
              variants={textvarients}
              initial="hidden"
              whileInView="visible"
              className="text-center sm:px-20"
            >
              Get the latest version of our app and enjoy the best coffee
              experience anywhere.
            </motion.p>
            {/* Images links */}
            <motion.div
              variants={imagevarients}
              initial="hidden"
              whileInView="visible"
              className="flex justify-center items-center gap-4"
            >
              <a
                href=""
                className="max-w-[150px] sm:max-w-[120px] md:max-w-[200px]"
              >
                <img src={AppStoreImg} alt="App Store" />
              </a>
              <a
                href=""
                className="max-w-[150px] sm:max-w-[120px] md:max-w-[200px]"
              >
                <img src={PlayStoreImg} alt="Play Store" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppBanner;
