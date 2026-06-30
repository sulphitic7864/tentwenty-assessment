"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left Side */}
      <div className="flex w-full items-center justify-center bg-white px-8 lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <h1 className="mb-5 text-[20px] font-bold text-[#111928]">
            Welcome back
          </h1>

          <form className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#111928]">
                Email
              </label>

              <input
                type="email"
                placeholder="name@example.com"
                className="w-full mt-2 rounded-lg border border-[#D1D5DB] px-4 py-3 outline-none transition focus:border-[#648ac2] text-[#6B7280]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#111928]">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••"
                  className="w-full mt-2 rounded-lg border border-[#D1D5DB] px-4 py-3  outline-none transition focus:border-[#648ac2] text-[#6B7280]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className=" cursor-pointer  hover:text-gray-700   absolute right-3 top-1 h-full flex items-center text-gray-500"
                >
                  {showPassword ? (
                    <AiOutlineEye size={20} />
                  ) : (
                    < AiOutlineEyeInvisible size={20} />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 rounded border-[#D1D5DB] bg-[#F9FAFB]"
              />
              <label
                htmlFor="remember"
                className="text-sm text-[#6B7280] font-medium"
              >
                Remember me
              </label>
            </div>

            <button
              type="submit"
              className="w-full text-sm bg-[#1A56DB] rounded-lg py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Sign In
            </button>
          </form>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 70 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="hidden w-1/2 items-center justify-center bg-[#2F61F5] lg:flex"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 5 }}
          className="flex flex-col px-20 text-left text-white"
        >
          <h2 className="mb-3 text-[40px] font-semibold capitalize">
            ticktock
          </h2>

          <p className="text-[#E5E7EB] text-base font-normal">
            Introducing ticktock, our cutting-edge timesheet web application
            designed to revolutionize how you manage employee work hours. With
            ticktock, you can effortlessly track and monitor attendance and
            productivity from anywhere, anytime, using any internet-connected
            device.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
