"use client";

import { motion } from "framer-motion";
import { fadeUp, imageReveal, staggerContainer } from "@/lib/animations";
import Image from "next/image";

const WhySection = () => {
  return (
    <section className="pt-10 md:pt-16 lg:pt-20 pb-16 md:pb-24 lg:pb-32">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="space-y-8 md:space-y-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col lg:flex-row lg:items-end gap-4 md:gap-6 lg:gap-16 xl:gap-21"
          >
            <div className="lg:w-1/2">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-primary w-2 h-2 rounded-full" />
                  <div className="text-black text-sm md:text-base leading-160 font-dm">
                    Value
                  </div>
                </div>
                <h2 className="text-black text-[32px] md:text-6xl font-bold leading-110">
                  WHY WITH US
                </h2>
              </div>
            </div>
            <div className="lg:w-1/2">
              <p className="text-black-400 text-base leading-160 font-dm">
                Tennis inspires discipline, boosts endurance, and creates
                connections that shape your journey on and off the court.
              </p>
            </div>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col lg:flex-row lg:items-start gap-8 md:gap-16 xl:gap-21"
          >
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4 md:gap-8 xl:gap-10">
                <motion.div
                  variants={imageReveal}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full rounded-3xl h-58 md:h-110 overflow-hidden"
                >
                  <Image
                    src="/images/why_large.jpg"
                    alt="Hero Background"
                    fill
                    priority
                    className="object-cover"
                  />
                </motion.div>
                <div className="flex flex-col gap-4 md:gap-8 xl:gap-10 h-full">
                  <motion.div
                    variants={fadeUp}
                    whileHover={{
                      y: -6,
                      scale: 1.02,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                    className="bg-primary rounded-3xl p-6 md:p-8"
                  >
                    <div className="space-y-2">
                      <h3 className="text-white text-4xl md:text-[64px] leading-110 font-dm font-semibold">
                        95%
                      </h3>
                      <p className="text-white text-sm md:text-base leading-160 font-dm">
                        Students Satisfaction
                      </p>
                    </div>
                  </motion.div>
                  <motion.div
                    variants={imageReveal}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                    className="relative w-full rounded-3xl h-full overflow-hidden"
                  >
                    <Image
                      src="/images/why_small.jpg"
                      alt="Hero Background"
                      fill
                      priority
                      className="object-cover"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <motion.div
                variants={staggerContainer}
                className="space-y-6 md:space-y-8"
              >
                <motion.div
                  variants={fadeUp}
                  whileHover={{
                    x: 6,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="flex items-start gap-4 md:gap-8"
                >
                  <motion.div
                    whileHover={{
                      scale: 1.1,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="text-primary font-dm font-semibold leading-110 text-2xl md:text-4xl"
                  >
                    01
                  </motion.div>
                  <div className="space-y-2">
                    <h3 className="text-black-500 leading-110 font-semibold text-lg md:text-2xl">
                      Fitness & Health
                    </h3>
                    <p className="text-black-300 text-sm md:text-base leading-160 font-dm">
                      Tennis keeps you active, improves endurance, and
                      strengthens your body.
                    </p>
                  </div>
                </motion.div>
                <motion.div
                  variants={fadeUp}
                  whileHover={{
                    x: 6,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="flex items-start gap-4 md:gap-8"
                >
                  <motion.div
                    whileHover={{
                      scale: 1.1,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="text-primary font-dm font-semibold leading-110 text-2xl md:text-4xl"
                  >
                    02
                  </motion.div>
                  <div className="space-y-2">
                    <h3 className="text-black-500 leading-110 font-semibold text-lg md:text-2xl">
                      Focus & Discipline
                    </h3>
                    <p className="text-black-300 text-sm md:text-base leading-160 font-dm">
                      Master concentration and develop the mental toughness
                      needed in life.
                    </p>
                  </div>
                </motion.div>
                <motion.div
                  variants={fadeUp}
                  whileHover={{
                    x: 6,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="flex items-start gap-4 md:gap-8"
                >
                  <motion.div
                    whileHover={{
                      scale: 1.1,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="text-primary font-dm font-semibold leading-110 text-2xl md:text-4xl"
                  >
                    03
                  </motion.div>
                  <div className="space-y-2">
                    <h3 className="text-black-500 leading-110 font-semibold text-lg md:text-2xl">
                      Social Connection
                    </h3>
                    <p className="text-black-300 text-sm md:text-base leading-160 font-dm">
                      Meet like-minded players, enjoy doubles, and expand your
                      community.
                    </p>
                  </div>
                </motion.div>
                <motion.div
                  variants={fadeUp}
                  whileHover={{
                    x: 6,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="flex items-start gap-4 md:gap-8"
                >
                  <motion.div
                    whileHover={{
                      scale: 1.1,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="text-primary font-dm font-semibold leading-110 text-2xl md:text-4xl"
                  >
                    04
                  </motion.div>
                  <div className="space-y-2">
                    <h3 className="text-black-500 leading-110 font-semibold text-lg md:text-2xl">
                      Competitive Spirit
                    </h3>
                    <p className="text-black-300 text-sm md:text-base leading-160 font-dm">
                      Experience the thrill of friendly matches or prepare for
                      professional tournaments.
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
