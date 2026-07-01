"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const [userName, setUserName] = useState("User");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    const sessionCookie = document.cookie
      .split(";")
      .map((item) => item.trim())
      .find((item) => item.startsWith("ticktock_session="));

    if (sessionCookie) {
      try {
        const decoded = decodeURIComponent(sessionCookie.split("=")[1]);
        const parsed = JSON.parse(decoded);
        setUserName(parsed.name || "User");
      } catch {
        setUserName("User");
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full border-b bg-white"
    >
      <div className="flex h-14 items-center justify-between px-4 sm:px-6 lg:px-10">
        <div className="flex items-center md:gap-6 gap-2">
          <div className="text-[#111928]  md:text-2xl text-xl font-semibold">
            ticktock
          </div>

          <div className="text-sm font-medium text-[#111928] capitalize">
            Timesheets
          </div>
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-1.5 hover:bg-gray-100 md:text-base text-sm font-medium text-[#6B7280]"
          >
            {userName}
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 mt-2 w-40 rounded-md bg-white shadow-md text-base font-medium  text-[#6B7280]"
              >
                <button className="w-full cursor-pointer px-4 py-2 text-left text-sm hover:bg-gray-100">
                  Profile
                </button>
                <button className="w-full cursor-pointer px-4 py-2 text-left text-sm hover:bg-gray-100">
                  Settings
                </button>
                <button
                  onClick={async () => {
                    await fetch("/api/auth/logout", { method: "POST" });
                    router.replace("/login");
                  }}
                  className="w-full cursor-pointer px-4 py-2 text-left text-sm text-red-500 hover:bg-gray-100"
                >
                  Logout
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}
