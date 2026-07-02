"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, imageReveal, stagger, buttonHover } from "@/lib/animations";

const BookingsFormSection = () => {
  return (
    <section className="py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 xl:px-0">
        <motion.div
          variants={imageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{
            scale: 1.01,
          }}
          transition={{
            duration: 0.4,
          }}
          className="group rounded-3xl relative overflow-hidden py-8 md:py-12 xl:py-20"
        >
          <Image
            src="/images/bg_form.jpg"
            alt="Hero Background"
            fill
            priority
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative z-10 max-w-[300px] md:max-w-2xl lg:max-w-4xl xl:max-w-5xl mx-auto p-6 md:p-10 xl:p-14 bg-white rounded-2xl"
          >
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8 md:space-y-14"
            >
              <motion.div variants={fadeUp} className="space-y-4">
                <h2 className="text-black text-[32px] md:text-6xl font-bold leading-110 text-center">
                  BOOK YOUR FIRST LESSON
                </h2>
                <p className="text-black-400 leading-160 text-sm md:text-base font-dm text-center">
                  Reserve your spot today and start swinging with confidence.
                </p>
              </motion.div>
              <div className="space-y-10">
                <motion.div
                  variants={stagger}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <motion.div
                    variants={fadeUp}
                    whileHover={{
                      y: -2,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="bg-primary-400 p-4 md:p-6 rounded-sm"
                  >
                    <input
                      placeholder="First Name"
                      className="w-full text-base leading-160 outline-none placeholder:text-black"
                    />
                  </motion.div>
                  <motion.div
                    variants={fadeUp}
                    whileHover={{
                      y: -2,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="bg-primary-400 p-4 md:p-6 rounded-sm"
                  >
                    <input
                      placeholder="Last Name"
                      className="w-full text-base leading-160 outline-none placeholder:text-black"
                    />
                  </motion.div>
                  <motion.div
                    variants={fadeUp}
                    whileHover={{
                      y: -2,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="bg-primary-400 p-4 md:p-6 rounded-sm"
                  >
                    <input
                      placeholder="Email"
                      className="w-full text-base leading-160 outline-none placeholder:text-black"
                    />
                  </motion.div>
                  <motion.div
                    variants={fadeUp}
                    whileHover={{
                      y: -2,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="bg-primary-400 p-4 md:p-6 rounded-sm"
                  >
                    <input
                      placeholder="Phone"
                      className="w-full text-base leading-160 outline-none placeholder:text-black"
                    />
                  </motion.div>
                  <motion.div
                    variants={fadeUp}
                    whileHover={{
                      y: -2,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="bg-primary-400 p-4 md:p-6 rounded-sm"
                  >
                    <select
                      name="Select Class"
                      className="w-full text-base leading-160 outline-none text-black-400"
                    >
                      <option value="" disabled>
                        Select Class
                      </option>
                      <option value="class-1">Class 1</option>
                    </select>
                  </motion.div>
                  <motion.div
                    variants={fadeUp}
                    whileHover={{
                      y: -2,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="bg-primary-400 p-4 md:p-6 rounded-sm"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <input
                        placeholder="Preferred Date & Time"
                        className="w-full text-base leading-160 outline-none placeholder:text-black"
                      />
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary"
                      >
                        <path d="M8 2v4" />
                        <path d="M16 2v4" />
                        <rect width="18" height="18" x="3" y="4" rx="2" />
                        <path d="M3 10h18" />
                        <path d="M8 14h.01" />
                        <path d="M12 14h.01" />
                        <path d="M16 14h.01" />
                        <path d="M8 18h.01" />
                        <path d="M12 18h.01" />
                        <path d="M16 18h.01" />
                      </svg>
                    </div>
                  </motion.div>
                </motion.div>
                <div className="flex justify-end">
                  <motion.div
                    variants={buttonHover}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                    className="font-dm text-white leading-160 text-lg flex items-center gap-4 p-2 pl-8 bg-primary rounded-full cursor-pointer"
                  >
                    Submit
                    <motion.div
                      whileHover={{
                        rotate: 8,
                        scale: 1.08,
                      }}
                      transition={{
                        duration: 0.2,
                      }}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center"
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
                        className="text-primary"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingsFormSection;
