"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, imageReveal } from "@/lib/animations";

const VideoSection = () => {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container mx-auto px-4 xl:px-0">
        <motion.div
          variants={imageReveal}
          whileHover={{
            scale: 1.01,
          }}
          transition={{
            duration: 0.4,
          }}
          className="group relative overflow-hidden w-full h-44 md:h-120 lg:h-141 rounded-3xl"
        >
          <Image
            src="/images/video_cover.jpg"
            alt="Hero Background"
            fill
            priority
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            whileHover={{
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.95,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 md:w-25 h-9 md:h-25 rounded-full bg-white flex items-center justify-center cursor-pointer"
          >
            <motion.div
              whileHover={{
                scale: 1.15,
              }}
              transition={{
                duration: 0.2,
              }}
            >
              <Image
                src="/play.svg"
                alt="play icon"
                width={32}
                height={38}
                className="w-3 h-3.5 md:w-8 md:h-[38px]"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default VideoSection;
