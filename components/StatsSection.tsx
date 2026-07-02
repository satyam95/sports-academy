"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

const StatsSection = () => {
  return (
    <section className="pt-8 lg:pt-12 pb-10 md:pb-16 lg:pb-20">
      <div className="container mx-auto px-4 xl:px-0">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0"
        >
          <motion.div
            variants={fadeUp}
            initial="rest"
            whileHover="hover"
            className="flex flex-col items-center gap-2"
          >
            <motion.h3
              whileHover={{
                scale: 1.05,
              }}
              transition={{
                duration: 0.2,
              }}
              className="text-black text-[36px] md:text-[64px] leading-110 font-semibold"
            >
              500+
            </motion.h3>
            <motion.p
              variants={fadeUp}
              className="text-black-400 text-sm md:text-base leading-160 font-dm"
            >
              Students Trained
            </motion.p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="rest"
            whileHover="hover"
            className="flex flex-col items-center gap-2"
          >
            <motion.h3
              whileHover={{
                scale: 1.05,
              }}
              transition={{
                duration: 0.2,
              }}
              className="text-black text-[36px] md:text-[64px] leading-110 font-semibold"
            >
              15
            </motion.h3>
            <motion.p
              variants={fadeUp}
              className="text-black-400 text-sm md:text-base leading-160 font-dm"
            >
              Years of Experience
            </motion.p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="rest"
            whileHover="hover"
            className="flex flex-col items-center gap-2"
          >
            <motion.h3
              whileHover={{
                scale: 1.05,
              }}
              transition={{
                duration: 0.2,
              }}
              className="text-black text-[36px] md:text-[64px] leading-110 font-semibold"
            >
              10+
            </motion.h3>
            <motion.p
              variants={fadeUp}
              className="text-black-400 text-sm md:text-base leading-160 font-dm"
            >
              Proefessional Coaches
            </motion.p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="rest"
            whileHover="hover"
            className="flex flex-col items-center gap-2"
          >
            <motion.h3
              whileHover={{
                scale: 1.05,
              }}
              transition={{
                duration: 0.2,
              }}
              className="text-black text-[36px] md:text-[64px] leading-110 font-semibold"
            >
              90%
            </motion.h3>
            <motion.p
              variants={fadeUp}
              className="text-black-400 text-sm md:text-base leading-160 font-dm"
            >
              Facility Utilization Rate
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
