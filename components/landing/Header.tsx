import { ArrowRight, Flame, PartyPopper } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Badge } from "../ui/badge";
import { ThemeToggle } from "../custom-ui/theme-toggle";

const Header = () => {
  return (
    <>
      {/* Header for mobile */}
      <div className="sm:hidden w-full p-2.5 bg-white dark:bg-black/5">
        <Link
          href={"#"}
          target="_blank"
          className="flex items-center justify-center gap-2"
        >
          <span className="flex items-center gap-6">
            <PartyPopper className="w-3.5 h-3.5" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-pink-500 font-medium text-sm">
              Snipkit is live! Check out our new componets.
            </span>
          </span>

          <div className="group relative inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-zinc-900 dark:bg-zinc-100 transition-colors">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-fuchsia-600 via-purple-500 to-pink-400 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500" />
            <div className="realtive z-10 flex items-center gap-2">
              <span className="text-white dark:text-zinc-900">SnipKit Pro</span>
              <ArrowRight className="w-3.5 h-3.5 text-white/90 dark:text-zinc-900/90" />
            </div>
          </div>
        </Link>
      </div>

      <div className="sticky top-0 left-0 right-0 z-50">
        <div className="bg-white dark:bg-black/5 w-full">
          {/* Rest of the header conyent */}
          <div className="flex items-center justify-between w-full flex-col">
            <div
              className={`
                    flex items-center justify-between
                    bg-linear-to-b from-white/90 via-gray-50/90 to-white/90 dark:from-zinc-900/90 dark:via-zinc-800/90 dark:to-zinc-90
                    shadow-[0_2px_2px_-2px_rgba(0,0,0,0.1)]
                    backdrop-blur-md
                    border-x border-b
                    border-[rgba(230, 230, 230, 0.7)] dark:border-[rgba(70, 70, 70, 0.7)]
                    w-full sm:min-w-[800px] sm:max-w-[1200px]
                    rounded-b-[28px]
                    px-4 py-2.5 
                    relative
                    transition-all duration-300 ease-in-out
                    `}
            >
              <div className="relative z-10 flex justify-between items-center  w-full gap-2">
                {/* logo section */}
                <div className="flex items-center gap-6">
                  <Link href={"/"} className="flex items-center gap-2">
                    <Flame className="w-6 h-6 text-green-500 dark:text-green-400" />
                    <span className="hidden sm:block font-semibold">
                      Snipkit
                    </span>
                  </Link>
                  <span className="text-zinc-300 dark:text-zinc-600">|</span>

                  {/* Desktop navigation */}
                  <div className="hidden sm:flex items-center gap-6">
                    <Link
                      href={"/docs/components/background-paths"}
                      className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors duration-200"
                    >
                      {" "}
                      Components{" "}
                    </Link>
                    <Link
                      href={"/pricing"}
                      className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors duration-200"
                    >
                      {" "}
                      Pricing{" "}
                    </Link>
                    <Link
                      href={"#"}
                      target="_blank"
                      className="text-sm font-medium text-zinc-600 
                                     flex gap-4 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors duration-200"
                    >
                      {" "}
                      Templates
                      <Badge variant="brand">new</Badge>
                    </Link>
                  </div>
                </div>

                {/* Right side items */}
                <div className="hidden sm:flex items-center gap-3">
                  <span className="text-zinc-300 dark:text-zinc-600"> | </span>
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
