"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, stagger, buttonHover, cardHover } from "@/lib/animations";
import { useState } from "react";
import { programs } from "@/data";

export default function ProgramsAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="space-y-2"
    >
      {programs.map((program, index) => {
        const isOpen = openIndex === index;

        return (
          <motion.div
            key={program.title}
            variants={fadeUp}
            whileHover={{
              y: -3,
            }}
            layout
            transition={{
              layout: {
                duration: 0.5,
                ease: [0.4, 0, 0.2, 1],
              },
            }}
            className={`rounded-3xl overflow-hidden ${
              isOpen ? "bg-primary" : ""
            }`}
          >
            <motion.button
              variants={buttonHover}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="w-full flex items-center justify-between px-8 py-6"
            >
              <h3
                className={`text-2xl font-semibold leading-110 transition-colors duration-300 ${
                  isOpen ? "text-white" : "text-black"
                }`}
              >
                {program.title}
              </h3>

              <motion.div
                animate={{
                  rotate: isOpen ? 180 : 0,
                }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isOpen ? "bg-white border border-primary" : "bg-primary"
                }`}
              >
                {isOpen ? (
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
                    className="text-primary"
                  >
                    <path d="m5 12 7-7 7 7" />
                    <path d="M12 19V5" />
                  </svg>
                ) : (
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
                )}
              </motion.div>
            </motion.button>

            <motion.div
              initial={false}
              animate={{
                height: isOpen ? "auto" : 0,
                opacity: isOpen ? 1 : 0,
              }}
              transition={{
                height: {
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: {
                  duration: 0.35,
                },
              }}
              className="overflow-hidden"
            >
              <div className="flex gap-8 px-8 pb-8">
                <motion.div
                  initial={{
                    scale: 0.96,
                    opacity: 0,
                  }}
                  animate={{
                    scale: isOpen ? 1 : 0.96,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{
                    duration: 0.4,
                  }}
                  className="group min-w-68 h-45 rounded-2xl relative overflow-hidden"
                >
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: isOpen ? 1 : 0,
                    y: isOpen ? 0 : 20,
                  }}
                  transition={{
                    duration: 0.35,
                    delay: isOpen ? 0.15 : 0,
                  }}
                  className="flex flex-col justify-between"
                >
                  <p className="text-white leading-160 text-base font-dm">
                    {program.description}
                  </p>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <h4 className="text-white leading-160 text-base">
                        Schedule:
                      </h4>

                      <div className="space-y-1">
                        {program.schedule.map((item) => (
                          <p
                            key={item}
                            className="text-white leading-160 text-base font-dm"
                          >
                            {item}
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-white leading-160 text-base">
                        Level:
                      </h4>

                      <p className="text-white leading-160 text-base font-dm">
                        {program.level}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
