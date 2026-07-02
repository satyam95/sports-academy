"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, imageReveal, stagger, buttonHover } from "@/lib/animations";

const CTASection = () => {
  return (
    <section className="py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 xl:px-0">
        <motion.div
          variants={imageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="group py-14 md:py-20 w-full relative overflow-hidden rounded-3xl"
        >
          <Image
            src="/images/bg_cta.jpg"
            alt="Hero Background"
            fill
            priority
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="relative z-10 space-y-14"
          >
            <motion.div variants={fadeUp} className="space-y-4 px-4 md:px-0">
              <h2 className="max-w-228 mx-auto text-center text-white text-[32px] md:text-6xl lg:text-8xl font-bold leading-110">
                TAKE THE FIRST STEP TODAY
              </h2>
              <p className="max-w-176 mx-auto text-center text-white text-sm md:text-base leading-160 font-dm">
                Train with expert coaches, access world-class courts, and build
                skills step by step, whether you’re a beginner or aiming for
                competition.
              </p>
            </motion.div>
            <div className="flex items-center justify-center">
              <motion.div
                variants={buttonHover}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                className="font-dm text-black leading-160 text-base md:text-lg flex items-center gap-4 p-2 pl-6 md:pl-8 bg-white rounded-full cursor-pointer"
              >
                Get Started Now
                <motion.div
                  whileHover={{
                    rotate: 12,
                    scale: 1.08,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className="w-10 h-10 bg-primary rounded-full flex items-center justify-center"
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
                    className="text-white"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
