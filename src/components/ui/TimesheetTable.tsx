"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Pagination from "./Pagination";
import StatusBadge from "./StatusBadge";
import { Timesheet } from "../../types/timesheet";

const data: Timesheet[] = [
  {
    week: 1,
    date: "1 - 5 January, 2024",
    status: "Completed",
    action: "View",
  },
  {
    week: 2,
    date: "8 - 12 January, 2024",
    status: "Completed",
    action: "View",
  },
  {
    week: 3,
    date: "15 - 19 January, 2024",
    status: "Incomplete",
    action: "Update",
  },
  {
    week: 4,
    date: "22 - 26 January, 2024",
    status: "Completed",
    action: "View",
  },
  {
    week: 5,
    date: "28 January - 1 February, 2024",
    status: "Missing",
    action: "Create",
  },
];

export default function TimesheetTable() {
  const router = useRouter();
  const [openFilter, setOpenFilter] = useState<"date" | "status" | null>(null);

  const [status, setStatus] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<string | null>(null);

  const ref = useRef<HTMLDivElement | null>(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(5);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpenFilter(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredData = data.filter((item) => {
    const statusMatch = !status || item.status === status;
    const dateMatch = !dateRange || item.date.includes(dateRange);

    return statusMatch && dateMatch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredData.length / perPage));

  const startIndex = (currentPage - 1) * perPage;

  const currentItems = filteredData.slice(startIndex, startIndex + perPage);

  const dropdownStyle =
    "absolute mt-2 w-44 rounded-md border bg-white shadow-lg z-10";

  const handleActionClick = (item: Timesheet) => {
    const params = new URLSearchParams();
    params.append("week", item.week.toString());
    params.append("date", item.date);
    params.append("status", item.status);
    if (dateRange) params.append("dateRange", dateRange);
    
    router.push(`/dashboard/details?${params.toString()}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-xl border bg-white md:p-6 p-3 shadow-sm"
    >
      <h2 className="mb-6 text-2xl font-bold text-[#111928]">
        Your Timesheets
      </h2>

      {/* Filters */}

      <div ref={ref} className="relative mb-6 flex gap-4 md:flex-row flex-col">
        {/* Date */}

        <div className="relative">
          <button
            onClick={() => setOpenFilter(openFilter === "date" ? null : "date")}
            className="md:min-w-[150px] w-full cursor-pointer rounded-md border border-[#D1D5DB] px-4 py-2 text-left text-sm text-[#6B7280]"
          >
            {dateRange ?? "Date Range"}
          </button>

          {openFilter === "date" && (
            <div className={dropdownStyle}>
              {["January", "February", "March"].map((month) => (
                <button
                  key={month}
                  onClick={() => {
                    setDateRange(month);
                    setOpenFilter(null);
                  }}
                  className="block w-full cursor-pointer px-4 py-2 text-left hover:bg-gray-100 text-sm font-normal text-gray-400 "
                >
                  {month}
                </button>
              ))}

              <button
                onClick={() => {
                  setDateRange(null);
                  setOpenFilter(null);
                }}
                className="block w-full cursor-pointer px-4 py-2 text-left text-red-500 hover:bg-gray-100"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Status */}

        <div className="relative">
          <button
            onClick={() =>
              setOpenFilter(openFilter === "status" ? null : "status")
            }
            className="md:min-w-[150px] w-full cursor-pointer rounded-md border border-[#D1D5DB] px-4 py-2 text-left text-sm text-[#6B7280]"
          >
            {status ?? "Status"}
          </button>

          {openFilter === "status" && (
            <div className={dropdownStyle}>
              {["Completed", "Incomplete", "Missing"].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setStatus(item);
                    setCurrentPage(1);
                    setOpenFilter(null);
                  }}
                  className="block w-full cursor-pointer px-4 py-2 text-left hover:bg-gray-100 text-sm text-gray-400 capitalize"
                >
                  {item}
                </button>
              ))}

              <button
                onClick={() => {
                  setStatus(null);
                  setCurrentPage(1);
                  setOpenFilter(null);
                }}
                className="block w-full cursor-pointer px-4 py-2 text-left text-red-500 hover:bg-gray-100"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Table */}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#F9FAFB] uppercase text-xs text-[#6B7280]">
            <tr>
              <th className="px-4 py-4 text-left">Week</th>
              <th className="px-4 py-4 text-left">Date</th>
              <th className="px-4 py-4 text-left">Status</th>
              <th className="px-4 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentItems.map((item, index) => (
              <motion.tr
                key={item.week}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b last:border-none"
              >
                <td className="bg-[#F9FAFB] px-4 py-5 font-semibold text-[#6B7280]  ">
                  {item.week}
                </td>

                <td className="px-4 py-5 text-[#6B7280] ">{item.date}</td>

                <td className="px-4 py-5">
                  <StatusBadge status={item.status} />
                </td>

                <td className="px-4 py-5 text-right">
                  <button 
                    onClick={() => handleActionClick(item)}
                    className="cursor-pointer font-medium text-[#2563EB]"
                  >
                    {item.action}
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={99}
        perPage={perPage}
        onPageChange={setCurrentPage}
        onPerPageChange={(value) => {
          setPerPage(value);
          setCurrentPage(1);
        }}
      />
    </motion.div>
  );
}
