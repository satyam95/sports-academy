"use client";
import { motion } from "framer-motion";
import { fadeUp, imageReveal, stagger } from "@/lib/animations";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="pt-10 pb-10 md:pb-16 lg:pb-20">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="space-y-14">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-black-500 uppercase text-[40px] md:text-7xl lg:text-8xl leading-110 font-bold text-center"
          >
            ACE YOUR GAME WITH Tennova
          </motion.h1>
          <motion.div
            variants={imageReveal}
            initial="hidden"
            animate="visible"
            className="relative w-full pt-12 md:pt-32 pb-8 px-8 rounded-3xl overflow-hidden"
          >
            <Image
              src="/images/hero.jpg"
              alt="Hero Background"
              fill
              priority
              className="object-cover"
            />
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="relative z-10 space-y-8 md:space-y-20"
            >
              <motion.h2
                variants={fadeUp}
                className="text-white uppercase text-[40px] md:text-7xl lg:text-8xl leading-110 font-bold text-center"
              >
                Game Starts Here
              </motion.h2>
              <motion.div
                variants={fadeUp}
                className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0"
              >
                <p className="text-center md:text-left max-w-100 lg:max-w-130 text-white text-sm md:text-base leading-160">
                  Train with expert coaches, access world-class courts, and
                  build skills step by step, whether you’re a beginner or aiming
                  for competition.
                </p>
                <motion.div
                  whileHover={{
                    y: -3,
                    scale: 1.02,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="font-dm text-black leading-160 text-base md:text-lg flex items-center gap-4 p-2 pl-6 md:pl-8 bg-white rounded-full cursor-pointer"
                >
                  Join Now
                  <motion.div
                    whileHover={{
                      rotate: 8,
                      scale: 1.08,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-full flex items-center justify-center"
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
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
