"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import TailwindCSS from "../icons/tailwind-css";
import Motion from "../icons/motion";
import ShadcnIcon from "../icons/shadcn";
import Nextjs from "../icons/nextjs";
import ReactIcon from "../icons/react";

const Features = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const handleMouseEnter = (iconName: string) => {
    setHoveredItem(iconName);
  };
  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  return (
    <>
      <div className="w-full max-w-none flex flex-col justify-start items-center z-10 mx-auto">
        <div className="grid grid-cols-3 md:flex md:flex-wrap items-center justify-start gap-6 md:gap-6 w-[95%] mx-auto py-4">
          {/* TailwindCSS Feature */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.3,
              delay: 0.1,
              ease: [0.23, 1, 0.32, 1],
            }}
            className={cn(
              "text-blue-600 dark:text-blue-400 relative flex flex-col items-center gap-2"
            )}
            onMouseEnter={() => handleMouseEnter("TailwindCSS")}
            onMouseLeave={handleMouseLeave}
          >
            <TailwindCSS className="w-8 h-8" aria-label="TailwindCSS" />
            <motion.span
              animate={{
                scale: hoveredItem === "TailwindCSS" ? 1.1 : 1,
                fontWeight: hoveredItem === "TailwindCSS" ? 500 : 400,
              }}
              className="text-xs text-center mt-1 whwitespace-nowrap text-black dark:text-white"
            >
              TailwindCSS
            </motion.span>
          </motion.div>

          {/* Motion feature  */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.3,
              delay: 0.1,
              ease: [0.23, 1, 0.32, 1],
            }}
            className={cn(
              "text-blue-600 dark:text-blue-400 relative flex flex-col items-center gap-2"
            )}
            onMouseEnter={() => handleMouseEnter("Motion")}
            onMouseLeave={handleMouseLeave}
          >
            <Motion className="w-8 h-8" aria-label="Motion" />
            <motion.span
              animate={{
                scale: hoveredItem === "Motion" ? 1.1 : 1,
                fontWeight: hoveredItem === "Motion" ? 500 : 400,
              }}
              className="text-xs text-center mt-1 whwitespace-nowrap text-black dark:text-white"
            >
              Motion
            </motion.span>
          </motion.div>

          {/* shadcn ui Feature */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.3,
              delay: 0.1,
              ease: [0.23, 1, 0.32, 1],
            }}
            className={cn(
              "text-blue-600 dark:text-blue-400 relative flex flex-col items-center gap-2"
            )}
            onMouseEnter={() => handleMouseEnter("Shadcn UI")}
            onMouseLeave={handleMouseLeave}
          >
            <ShadcnIcon className="w-8 h-8" aria-label="Shadcn UI" />
            <motion.span
              animate={{
                scale: hoveredItem === "Shadcn UI" ? 1.1 : 1,
                fontWeight: hoveredItem === "Shadcn UI" ? 500 : 400,
              }}
              className="text-xs text-center mt-1 whwitespace-nowrap text-black dark:text-white"
            >
              Shadcn UI
            </motion.span>
          </motion.div>

          {/* Nextjs Feature */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.3,
              delay: 0.1,
              ease: [0.23, 1, 0.32, 1],
            }}
            className={cn(
              "text-blue-600 dark:text-blue-400 relative flex flex-col items-center gap-2"
            )}
            onMouseEnter={() => handleMouseEnter("Nextjs")}
            onMouseLeave={handleMouseLeave}
          >
            <Nextjs className="w-8 h-8" aria-label="Nextjs" />
            <motion.span
              animate={{
                scale: hoveredItem === "Nextjs" ? 1.1 : 1,
                fontWeight: hoveredItem === "Nextjs" ? 500 : 400,
              }}
              className="text-xs text-center mt-1 whwitespace-nowrap text-black dark:text-white"
            >
              Nextjs
            </motion.span>
          </motion.div>

          {/* React Feature */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.3,
              delay: 0.1,
              ease: [0.23, 1, 0.32, 1],
            }}
            className={cn(
              "text-blue-600 dark:text-blue-400 relative flex flex-col items-center gap-2"
            )}
            onMouseEnter={() => handleMouseEnter("React")}
            onMouseLeave={handleMouseLeave}
          >
            <ReactIcon className="w-8 h-8" aria-label="React" />
            <motion.span
              animate={{
                scale: hoveredItem === "React" ? 1.1 : 1,
                fontWeight: hoveredItem === "React" ? 500 : 400,
              }}
              className="text-xs text-center mt-1 whwitespace-nowrap text-black dark:text-white"
            >
              React
            </motion.span>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Features;
