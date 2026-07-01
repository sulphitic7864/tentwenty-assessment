"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("demo@example.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const sessionCookie = document.cookie
      .split(";")
      .map((item) => item.trim())
      .find((item) => item.startsWith("ticktock_session="));

    if (sessionCookie) {
      router.replace("/dashboard");
    }
  }, [router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      setError("Invalid email or password. Try demo@example.com / password123.");
      setIsSubmitting(false);
      return;
    }

    router.replace("/dashboard");
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="flex w-full items-center justify-center bg-white px-8 lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <h1 className="mb-5 text-[20px] font-bold text-[#111928]">Welcome back</h1>
          <p className="mb-5 text-sm text-[#6B7280]">
            Use <span className="font-semibold">demo@example.com</span> with password <span className="font-semibold">password123</span>.
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-medium text-[#111928]">Email</label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
                className="mt-2 w-full rounded-lg border border-[#D1D5DB] px-4 py-3 text-[#6B7280] outline-none transition focus:border-[#648ac2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#111928]">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••••"
                  className="mt-2 w-full rounded-lg border border-[#D1D5DB] px-4 py-3 text-[#6B7280] outline-none transition focus:border-[#648ac2]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1 flex h-full cursor-pointer items-center text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <AiOutlineEye size={20} /> : <AiOutlineEyeInvisible size={20} />}
                </button>
              </div>
            </div>

            {error ? <p className="text-sm text-red-500">{error}</p> : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full cursor-pointer rounded-lg bg-[#1A56DB] py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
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
          <h2 className="mb-3 text-[40px] font-semibold capitalize">ticktock</h2>
          <p className="text-base font-normal text-[#E5E7EB]">
            Introducing ticktock, our cutting-edge timesheet web application designed to revolutionize how you manage employee work hours.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
