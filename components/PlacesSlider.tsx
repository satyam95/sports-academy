"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { places } from "@/data";
import { useSlider } from "@/hooks/useSlider";
import { variants, buttonHover, cardHover } from "@/lib/animations";

export default function PlacesSlider() {
  const { index, direction, next, prev } = useSlider(places.length);
  const place = places[index];

  return (
    <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.5,
            ease: "easeInOut",
          }}
          className="group relative overflow-hidden rounded-3xl h-full"
        >
          <Image
            src={place.large}
            fill
            alt={place.title}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </motion.div>
      </AnimatePresence>
      <div className="flex justify-between">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: 0.5,
            }}
            className="space-y-8 w-56 lg:w-82 xl:w-105"
          >
            <motion.div
              variants={cardHover}
              initial="rest"
              whileHover="hover"
              className="group relative h-75 rounded-3xl overflow-hidden"
            >
              <Image
                src={place.small}
                fill
                alt={place.title}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
            <motion.div
              variants={cardHover}
              initial="rest"
              whileHover="hover"
              className="bg-primary rounded-3xl p-6"
            >
              <div className="space-y-6">
                <h3 className="text-white text-2xl leading-110 font-semibold">
                  {place.title}
                </h3>
                <div className="space-y-2">
                  <p className="text-white text-base leading-160 font-dm flex items-center gap-6">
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
                    >
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {place.address}
                  </p>
                  <p className="text-white text-base leading-160 font-dm flex items-center gap-6">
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
                    >
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                    {place.phone}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="w-30 flex flex-col justify-between">
          <div className="space-y-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{
                  y: 24,
                  opacity: 0,
                  scale: 0.96,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  y: -24,
                  opacity: 0,
                  scale: 0.96,
                }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-end justify-between"
              >
                <div className="text-black text-[64px] leading-110 font-semibold">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="text-black-400 leading-110 font-dm font-medium text-2xl mb-3">
                  /{String(places.length).padStart(2, "0")}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="text-black-300 text-base font-dm leading-160">
              Courts location
            </div>
          </div>
          <div className="flex items-center justify-between">
            <motion.button
              variants={buttonHover}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              onClick={prev}
              className="w-14 h-14 border border-primary rounded-full flex items-center justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary"
              >
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </svg>
            </motion.button>
            <motion.button
              variants={buttonHover}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              onClick={next}
              className="w-14 h-14 bg-primary rounded-full flex items-center justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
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
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
