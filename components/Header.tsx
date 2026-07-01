"use client";

import { buttonHover, headerContainer, headerItem } from "@/lib/animations";
import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const navItems = ["Home", "About Us", "Classes", "Pricing"];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-xl bg-white/80 shadow-sm" : "bg-transparent"}`}
    >
      <div className="hidden md:block container mx-auto px-4 xl:px-0">
        <motion.div
          variants={headerContainer}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-between py-3"
        >
          <motion.div
            whileHover={{
              scale: 1.05,
            }}
            transition={{
              duration: 0.2,
            }}
            className="text-black-500 text-2xl font-bold cursor-pointer"
          >
            Tennova
          </motion.div>
          <motion.nav variants={headerItem}>
            <ul className="flex items-center gap-8 lg:gap-14">
              {navItems.map((item, index) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="relative text-base leading-160 font-dm transition-colors duration-300 group"
                  >
                    <span
                      className={
                        index === 0
                          ? "text-primary font-semibold"
                          : "text-black-400"
                      }
                    >
                      {item}
                    </span>
                    <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
          <motion.div variants={headerItem}>
            <motion.button
              variants={buttonHover}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              className="bg-primary text-white px-6 py-3 rounded-full flex items-center gap-3 font-dm text-base cursor-pointer"
            >
              Contact Us
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
      <div className="md:hidden container mx-auto px-4">
        <motion.div
          variants={headerContainer}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-between py-3"
        >
          <motion.div
            whileHover={{
              scale: 1.05,
            }}
            transition={{
              duration: 0.2,
            }}
            className="text-black-500 text-2xl font-bold cursor-pointer"
          >
            Tennova
          </motion.div>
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
            className="text-black-500"
          >
            <path d="M4 5h16" />
            <path d="M4 12h16" />
            <path d="M4 19h16" />
          </svg>
        </motion.div>
      </div>
    </header>
  );
}
