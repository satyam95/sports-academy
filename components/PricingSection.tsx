"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, cardHover, buttonHover } from "@/lib/animations";

const PricingSection = () => {
  return (
    <section className="py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="w-full flex flex-col lg:flex-row justify-between gap-10 xl:gap-25">
          <div className="lg:w-[28%]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="bg-primary w-2 h-2 rounded-full" />
                <div className="text-black text-sm md:text-base leading-160 font-dm">
                  Pricing Plan
                </div>
              </div>
              <h2 className="text-black text-[32px] md:text-6xl font-bold leading-110">
                CHOOSE YOUR PLAN
              </h2>
              <p className="text-black-400 leading-160 text-sm md:text-base font-dm">
                From first-time players to future pros, we’ve got a plan that
                fits you.
              </p>
            </motion.div>
          </div>
          <div className="lg:w-[72%]">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-10"
            >
              <motion.div
                variants={cardHover}
                initial="rest"
                whileHover="hover"
                className="border border-black/30 rounded-3xl p-8"
              >
                <div className="space-y-6 md:space-y-8">
                  <div className="space-y-2">
                    <h4 className="text-black text-lg md:text-2xl leading-110 font-semibold">
                      Starter Plan
                    </h4>
                    <p className="text-black-300 text-sm md:text-base leading-160 font-dm">
                      Great for beginners with group classes, beginner court
                      access.
                    </p>
                  </div>
                  <div className="flex items-end gap-1">
                    <motion.div
                      whileHover={{
                        scale: 1.05,
                      }}
                      transition={{
                        duration: 0.2,
                      }}
                      className="text-black text-[36px] md:text-[64px] leading-110 font-semibold"
                    >
                      $49
                    </motion.div>
                    <div className="text-black-300 text-sm md:text-base leading-160 font-dm">
                      / month
                    </div>
                  </div>
                  <div className="w-full h-px bg-black/20" />
                  <motion.div variants={stagger} className="space-y-2 md:space-y-4">
                    <motion.div
                      variants={fadeUp}
                      className="flex items-center gap-4"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary w-4 h-4 md:w-5 md:h-5"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <div className="text-black-300 text-sm md:text-base leading-160 font-dm">
                        4 group classes per month
                      </div>
                    </motion.div>
                    <motion.div
                      variants={fadeUp}
                      className="flex items-center gap-4"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary w-4 h-4 md:w-5 md:h-5"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <div className="text-black-300 text-sm md:text-base leading-160 font-dm">
                        Access to beginner courts
                      </div>
                    </motion.div>
                    <motion.div
                      variants={fadeUp}
                      className="flex items-center gap-4"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary w-4 h-4 md:w-5 md:h-5"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <div className="text-black-300 text-sm md:text-base leading-160 font-dm">
                        Basic equipment included
                      </div>
                    </motion.div>
                    <motion.div
                      variants={fadeUp}
                      className="flex items-center gap-4"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary w-4 h-4 md:w-5 md:h-5"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <div className="text-black-300 text-sm md:text-base leading-160 font-dm">
                        Free assessment session
                      </div>
                    </motion.div>
                  </motion.div>
                  <motion.div
                    variants={buttonHover}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                    className="text-white text-base md:text-lg leading-160 font-dm w-full bg-primary rounded-full text-center py-2 md:py-4 cursor-pointer"
                  >
                    Join Now
                  </motion.div>
                </div>
              </motion.div>
              <motion.div
                variants={cardHover}
                initial="rest"
                whileHover="hover"
                className="bg-primary rounded-3xl p-8"
              >
                <div className="space-y-6 md:space-y-8">
                  <div className="space-y-2">
                    <h4 className="text-white text-lg md:text-2xl leading-110 font-semibold">
                      Pro Plan
                    </h4>
                    <p className="text-white text-sm md:text-base leading-160 font-dm">
                      For serious players: unlimited classes, full court access,
                      and a custom program.
                    </p>
                  </div>
                  <div className="flex items-end gap-1">
                    <motion.div
                      whileHover={{
                        scale: 1.05,
                      }}
                      transition={{
                        duration: 0.2,
                      }}
                      className="text-white text-[36px] md:text-[64px] leading-110 font-semibold"
                    >
                      $89
                    </motion.div>
                    <div className="text-white text-sm md:text-base leading-160 font-dm">
                      / month
                    </div>
                  </div>
                  <div className="w-full h-px bg-white/20" />
                  <motion.div variants={stagger} className="space-y-2 md:space-y-4">
                    <motion.div
                      variants={fadeUp}
                      className="flex items-center gap-4"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-white w-4 h-4 md:w-5 md:h-5"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <div className="text-white text-sm md:text-base leading-160 font-dm">
                        4 group classes per month
                      </div>
                    </motion.div>
                    <motion.div
                      variants={fadeUp}
                      className="flex items-center gap-4"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-white w-4 h-4 md:w-5 md:h-5"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <div className="text-white text-sm md:text-base leading-160 font-dm">
                        Access to beginner courts
                      </div>
                    </motion.div>
                    <motion.div
                      variants={fadeUp}
                      className="flex items-center gap-4"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-white w-4 h-4 md:w-5 md:h-5"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <div className="text-white text-sm md:text-base leading-160 font-dm">
                        Basic equipment included
                      </div>
                    </motion.div>
                    <motion.div
                      variants={fadeUp}
                      className="flex items-center gap-4"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-white w-4 h-4 md:w-5 md:h-5"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <div className="text-white text-sm md:text-base leading-160 font-dm">
                        Free assessment session
                      </div>
                    </motion.div>
                  </motion.div>
                  <motion.div
                    variants={buttonHover}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                    className="text-primary text-base md:text-lg leading-160 font-dm w-full bg-white rounded-full text-center py-2 md:py-4 cursor-pointer"
                  >
                    Join Now
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
