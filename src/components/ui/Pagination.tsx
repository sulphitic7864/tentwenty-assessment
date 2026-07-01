"use client";

import { motion } from "framer-motion";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  perPage: number;
  onPageChange: (page: number) => void;
  onPerPageChange: (value: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  perPage,
  onPageChange,
  onPerPageChange,
}: PaginationProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
    >
      {/* Left Side */}
      <div>
        <select
          value={perPage}
          onChange={(e) => onPerPageChange(Number(e.target.value))}
          className="h-8 cursor-pointer rounded-md border border-[#D1D5DB] bg-white px-3 text-xs text-[#6B7280] outline-none"
        >
          <option value={5}>5 per page</option>
          <option value={10}>10 per page</option>
          <option value={20}>20 per page</option>
        </select>
      </div>

      {/* Right Side */}
      <div className="flex items-center overflow-hidden rounded-md border border-[#E5E7EB] bg-white">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="h-8 cursor-pointer border-r border-[#E5E7EB] px-3 text-xs text-[#6B7280] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>

        {[1, 2, 3, 4, 5, 6, 7, 8].map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`h-8 w-8 cursor-pointer border-r border-[#E5E7EB] text-xs ${
              currentPage === page
                ? "font-semibold text-[#2563EB]"
                : "text-[#6B7280]"
            }`}
          >
            {page}
          </button>
        ))}

        <span className="flex h-8 w-8 items-center justify-center border-r border-[#E5E7EB] text-xs text-[#6B7280]">
          ...
        </span>

        <button className="h-8 w-8 cursor-pointer border-r border-[#E5E7EB] text-xs text-[#6B7280]">
          {totalPages}
        </button>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="h-8 cursor-pointer px-3 text-xs text-[#6B7280] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </motion.div>
  );
}