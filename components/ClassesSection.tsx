"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, stagger, imageReveal } from "@/lib/animations";
import ProgramsAccordion from "./ProgramsAccordion";

const ClassesSection = () => {
  return (
    <section className="py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 xl:px-0">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full flex flex-col lg:flex-row justify-between gap-8 md:gap-10 xl:gap-15"
        >
          <div className="lg:w-[40%]">
            <div className="h-full flex flex-col lg:gap-10 justify-between">
              <motion.div variants={fadeUp} className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="bg-primary w-2 h-2 rounded-full" />
                  <div className="text-black text-sm md:text-base leading-160 font-dm">
                    Classes
                  </div>
                </div>
                <h2 className="text-black text-[32px] md:text-6xl font-bold leading-110">
                  TRAINING PROGRAMS FOR EVERY PLAYER
                </h2>
                <p className="text-black-400 leading-160 text-sm md:text-base font-dm">
                  Flexible programs designed for every age, skill level, and
                  goal—helping you grow step by step.
                </p>
              </motion.div>
              <motion.div
                variants={imageReveal}
                className="group w-full lg:h-60 rounded-3xl relative overflow-hidden"
              >
                <Image
                  src="/images/classes_main.jpg"
                  alt="Hero Background"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            </div>
          </div>
          <div className="lg:w-[60%]">
            <motion.div variants={fadeUp}>
              <ProgramsAccordion />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ClassesSection;
