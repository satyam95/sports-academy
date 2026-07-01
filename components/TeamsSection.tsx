"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

const TeamsSection = () => {
  return (
    <section className="py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="space-y-8 md:space-y-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="bg-primary w-2 h-2 rounded-full" />
              <div className="text-black text-sm md:text-base leading-160 font-dm">
                Coaches
              </div>
            </div>
            <h2 className="text-black text-[32px] md:text-6xl font-bold leading-110">
              MEET OUR COACHES
            </h2>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 xl:gap-10"
          >
            <motion.div
              variants={fadeUp}
              initial="rest"
              whileHover="hover"
              className="group md:mt-14 w-full h-95 md:h-116 rounded-3xl relative overflow-hidden p-7 flex flex-col justify-end"
            >
              <Image
                src="/images/coach_1.png"
                alt="Hero Background"
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <motion.div
                whileHover={{
                  y: -4,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="relative z-10 bg-white rounded-2xl p-4 md:p-5"
              >
                <div className="space-y-2">
                  <h3 className="text-black text-base md:text-xl font-semibold leading-110">
                    Coach Mia Harper
                  </h3>
                  <p className="text-black-400 font-dm text-xs md:text-base leading-160">
                    Great with beginners and intermediates.
                  </p>
                </div>
              </motion.div>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial="rest"
              whileHover="hover"
              className="group w-full h-95 md:h-116 rounded-3xl relative overflow-hidden p-7 flex flex-col justify-end"
            >
              <Image
                src="/images/coach_2.jpg"
                alt="Hero Background"
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="relative z-10 bg-white rounded-2xl p-4 md:p-5"
              >
                <div className="space-y-2">
                  <h3 className="text-black text-base md:text-xl font-semibold leading-110">
                    Coach Daniel Rivera
                  </h3>
                  <p className="text-black-400 font-dm text-xs md:text-base leading-160">
                    Expert in youth and competitive training.
                  </p>
                </div>
              </motion.div>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial="rest"
              whileHover="hover"
              className="group md:mt-14 w-full h-95 md:h-116 rounded-3xl relative overflow-hidden p-7 flex flex-col justify-end"
            >
              <Image
                src="/images/coach_3.jpg"
                alt="Hero Background"
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="relative z-10 bg-white rounded-2xl p-4 md:p-5"
              >
                <div className="space-y-2">
                  <h3 className="text-black text-base md:text-xl font-semibold leading-110">
                    Coach Kenji Sato
                  </h3>
                  <p className="text-black-400 font-dm text-xs md:text-base leading-160">
                    Focuses on fitness and smart strategies.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TeamsSection;
