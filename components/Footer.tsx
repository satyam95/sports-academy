"use client";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="py-4 md:py-10 lg:py-15"
    >
      <div className="container mx-auto px-4 xl:px-0">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="bg-primary p-6 md:p-10 lg:p-15 pb-6 rounded-4xl"
        >
          <div className="pb-10 md:pb-14 border-b-1 border-white/40">
            <div className="flex flex-col md:flex-row md:items-start justify-center md:justify-between gap-8 md:gap-0">
              <div className="space-y-4">
                <h3 className="max-w-98 text-center md:text-left text-white text-2xl md:text-4xl font-semibold leading-110">
                  Stay updated with special offers from us!
                </h3>
                <p className="text-center md:text-left text-white text-sm md:text-base leading-160 font-dm">
                  Coaching for every player, at every level, in every stage of
                  the game.
                </p>
              </div>
              <motion.div
                whileHover={{
                  scale: 1.01,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="w-full md:w-106 rounded-full bg-white p-2 pl-6 flex items-center justify-between"
              >
                <input
                  placeholder="Enter your email here"
                  className="text-bases w-full flex-1 leading-160 outline-none placeholder:text-black"
                />
                <motion.div
                  whileHover={{
                    scale: 1.08,
                    rotate: 5,
                  }}
                  whileTap={{
                    scale: 0.95,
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
          </div>
          <div className="py-10 md:py-14">
            <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-0">
              <div className="flex-1 space-y-6">
                <div className="space-y-3">
                  <motion.h2
                    whileHover={{
                      scale: 1.03,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="text-white text-5xl leading-110 -tracking-4 font-bold"
                  >
                    Tennova
                  </motion.h2>
                  <p className="text-white text-sm md:text-base leading-160 font-dm">
                    Coaching for every player, at every level, in every stage of
                    the game.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <motion.div
                    whileHover={{
                      y: -3,
                      scale: 1.08,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="w-10 h-10 rounded-full border border-white flex items-center justify-center"
                  >
                    <div className="text-sm text-white leading-160 font-bold">
                      FB
                    </div>
                  </motion.div>
                  <motion.div
                    whileHover={{
                      y: -3,
                      scale: 1.08,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="w-10 h-10 rounded-full border border-white flex items-center justify-center"
                  >
                    <div className="text-sm text-white leading-160 font-bold">
                      IG
                    </div>
                  </motion.div>
                  <motion.div
                    whileHover={{
                      y: -3,
                      scale: 1.08,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="w-10 h-10 rounded-full border border-white flex items-center justify-center"
                  >
                    <div className="text-sm text-white leading-160 font-bold">
                      YT
                    </div>
                  </motion.div>
                </div>
              </div>
              <div className="w-full md:w-106">
                <div className="flex items-start justify-between gap-10 md:gap-0">
                  <div className="w-25 space-y-4">
                    <h3 className="text-white text-base md:text-lg leading-160 font-dm font-bold">
                      Quick Links
                    </h3>
                    <ul className="space-y-2">
                      <motion.li
                        whileHover={{
                          x: 4,
                        }}
                        transition={{
                          duration: 0.2,
                        }}
                        className="text-white text-sm md:text-base leading-160 font-dm cursor-pointer"
                      >
                        Home
                      </motion.li>
                      <motion.li
                        whileHover={{
                          x: 4,
                        }}
                        transition={{
                          duration: 0.2,
                        }}
                        className="text-white text-sm md:text-base leading-160 font-dm cursor-pointer"
                      >
                        About
                      </motion.li>
                      <motion.li
                        whileHover={{
                          x: 4,
                        }}
                        transition={{
                          duration: 0.2,
                        }}
                        className="text-white text-sm md:text-base leading-160 font-dm cursor-pointer"
                      >
                        Classes
                      </motion.li>
                      <motion.li
                        whileHover={{
                          x: 4,
                        }}
                        transition={{
                          duration: 0.2,
                        }}
                        className="text-white text-sm md:text-base leading-160 font-dm cursor-pointer"
                      >
                        Pricing
                      </motion.li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-white text-base md:text-lg leading-160 font-dm font-bold">
                      Contact
                    </h3>
                    <ul className="space-y-2">
                      <motion.li
                        whileHover={{
                          x: 4,
                        }}
                        transition={{
                          duration: 0.2,
                        }}
                        className="text-white text-sm md:text-base leading-160 font-dm flex items-start md:items-center gap-2"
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
                          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        123 Main Street, City Center
                      </motion.li>
                      <motion.li
                        whileHover={{
                          x: 4,
                        }}
                        transition={{
                          duration: 0.2,
                        }}
                        className="text-white text-sm md:text-base leading-160 font-dm flex items-start md:items-center gap-2"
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
                          <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                        </svg>
                        (123) 456-7890
                      </motion.li>
                      <motion.li
                        whileHover={{
                          x: 4,
                        }}
                        transition={{
                          duration: 0.2,
                        }}
                        className="text-white text-sm md:text-base leading-160 font-dm flex items-start md:items-center gap-2"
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
                          <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                        </svg>
                        info@bouncy.com
                      </motion.li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t-1 border-white/40 pt-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
                delay: 0.3,
              }}
              className="text-white text-sm md:text-base text-center leading-160 font-dm"
            >
              © 2025 Bouncy. All Rights Reserved.
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
