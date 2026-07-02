"use client";

import { motion } from "framer-motion";
import { buttonHover, cardHover } from "@/lib/animations";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/data";

export default function TestimonialSlider() {
  const [isMobile, setIsMobile] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [cardWidth, setCardWidth] = useState(0);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  useEffect(() => {
    const update = () => {
      if (!sliderRef.current) return;

      const firstCard = sliderRef.current.children[0] as HTMLElement;
      if (firstCard) {
        setCardWidth(firstCard.offsetWidth);
      }
    };

    update();

    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [isMobile]);

  const visibleCards = isMobile ? 1 : 3;

  const slides = [...testimonials, ...testimonials.slice(0, visibleCards)];

  const [index, setIndex] = useState(0);
  const [transition, setTransition] = useState(true);

  const next = () => {
    setIndex((prev) => prev + 1);
  };

  const prev = () => {
    if (index === 0) {
      setTransition(false);
      setIndex(testimonials.length);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransition(true);
          setIndex(testimonials.length - 1);
        });
      });

      return;
    }

    setIndex((prev) => prev - 1);
  };

  useEffect(() => {
    if (index === testimonials.length) {
      const timer = setTimeout(() => {
        setTransition(false);
        setIndex(0);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setTransition(true);
          });
        });
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [index]);

  useEffect(() => {
    setIndex(0);
  }, [isMobile]);

  return (
    <div className="flex flex-col lg:flex-row items-center md:items-end justify-between gap-8 xl:gap-14">
      <div className="w-full lg:flex-1 overflow-hidden">
        <motion.div
          ref={sliderRef}
          className="flex gap-6"
          animate={{
            x: -(index * (cardWidth + 24)),
          }}
          transition={
            transition
              ? {
                  duration: 0.5,
                  ease: "easeInOut",
                }
              : {
                  duration: 0,
                }
          }
        >
          {slides.map((item, idx) => (
            <motion.div
              key={idx}
              variants={cardHover}
              initial="rest"
              whileHover="hover"
              className="
  flex-none
  basis-full
  md:basis-[calc((100%-48px)/3)]
  bg-primary-400
  rounded-2xl
  py-8
  px-6
"
            >
              <div className="space-y-20">
                <div className="flex items-start justify-between">
                  <Image
                    src="/quotes.png"
                    alt="quotes icon"
                    width={54}
                    height={40}
                  />

                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Image
                        key={i}
                        src="/star.png"
                        alt="star icon"
                        width={18}
                        height={17}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-14">
                  <p className="text-black text-base leading-160 font-dm">
                    {item.text}
                  </p>

                  <div className="flex items-center gap-4">
                    <motion.div
                      whileHover={{
                        scale: 1.08,
                      }}
                      transition={{
                        duration: 0.2,
                      }}
                      className="h-12 w-12 rounded-full relative overflow-hidden"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </motion.div>

                    <div>
                      <h4 className="text-black text-base leading-160">
                        {item.name}
                      </h4>

                      <p className="text-black text-sm leading-160 font-dm">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className="flex items-center justify-between gap-4">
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
  );
}
