"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

import PlacesSlider from "./PlacesSlider";
import MobilePlacesSlider from "./MobilePlacesSlider";

const PlacesSection = () => {
  return (
    <section className="py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="space-y-8 md:space-y-14">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="flex flex-col lg:flex-row lg:items-end gap-4 md:gap-6 lg:gap-16"
          >
            <div className="lg:w-1/2">
              <motion.div variants={fadeUp} className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-primary w-2 h-2 rounded-full" />
                  <div className="text-black text-sm md:text-base leading-160 font-dm">
                    Courts
                  </div>
                </div>
                <h2 className="text-black text-[32px] md:text-6xl font-bold leading-110">
                  YOUR TENNIS SPACES
                </h2>
              </motion.div>
            </div>
            <div className="lg:w-1/2">
              <motion.p
                variants={fadeUp}
                className="lg:text-right text-black-400 text-base leading-160 font-dm"
              >
                Play on world-class courts designed for every player’s needs.
              </motion.p>
            </div>
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="hidden md:block"
          >
            <PlacesSlider />
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:hidden"
          >
            <MobilePlacesSlider />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PlacesSection;
