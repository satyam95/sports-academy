"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  fadeUp,
  fadeLeft,
  fadeRight,
  imageReveal,
  stagger,
  buttonHover,
} from "@/lib/animations";

const StorySection = () => {
  return (
    <section className="pt-16 lg:pt-20 pb-10 md:pb-24 lg:pb-32">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="space-y-8 md:space-y-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-4">
              <div className="bg-primary w-2 h-2 rounded-full" />
              <div className="text-black text-sm md:text-base leading-160 font-dm">
                Our Story
              </div>
            </div>
            <h2 className="text-black text-[32px] md:text-6xl font-bold leading-110">
              HOW BOUNCY BEGAN
            </h2>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-6 md:space-y-11"
          >
            <motion.div variants={fadeRight} className="max-w-[790px] ml-auto">
              <p className="text-black-400 leading-160 text-lg md:text-3xl font-dm">
                With a strong belief in community-driven sports, we built a
                program that welcomes beginners and nurtures aspiring champions.
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-col md:flex-row items-end gap-6 md:gap-20">
              <div className="w-full md:w-[410px] flex justify-between gap-6 md:gap-8">
                <motion.div
                  variants={imageReveal}
                  whileHover={{
                    scale: 1.03,
                  }}
                  transition={{
                    duration: 0.35,
                  }}
                  className="group relative overflow-hidden w-full md:w-[162px] h-[162px] rounded-3xl bg-gray-200"
                >
                  <Image
                    src="/images/story_small.jpg"
                    alt="Hero Background"
                    fill
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </motion.div>
                <motion.div
                  variants={imageReveal}
                  whileHover={{
                    scale: 1.03,
                  }}
                  transition={{
                    duration: 0.35,
                  }}
                  className="group relative overflow-hidden w-full md:w-[216px] h-[162px] rounded-3xl bg-gray-200"
                >
                  <Image
                    src="/images/story_large.jpg"
                    alt="Hero Background"
                    fill
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </motion.div>
              </div>
              <div className="md:w-[850px] flex flex-col xl:flex-row gap-4 xl:gap-0 items-end justify-between">
                <motion.p
                  variants={fadeLeft}
                  className="text-black-400 text-sm md:text-base leading-160 font-dm max-w-101"
                >
                  Every lesson is designed to balance skill, fitness, and fun.
                  Our mission is simple: to grow the love of tennis, one player
                  at a time.
                </motion.p>
                <motion.div
                  variants={buttonHover}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  className="hidden md:block text-white leading-160 font-dm text-lg bg-primary px-8 py-4 rounded-full cursor-pointer"
                >
                  Start Your Journey
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
