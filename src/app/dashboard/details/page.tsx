"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState, useRef, useEffect } from "react";
import Navbar from "../../../components/ui/Navbar";
import Footer from "../../../components/ui/Footer";
import AddTaskModal from "../../../components/modal/AddTaskModal";

function TimesheetDetailsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const week = searchParams.get("week") || "";
  const date = searchParams.get("date") || "";
  const status = (searchParams.get("status") || "") as "Completed" | "Incomplete" | "Missing";

  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [openModalForDay, setOpenModalForDay] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<{ dayDate: string; taskId: number } | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Sample tasks data for each day
  const [weeklyTasks, setWeeklyTasks] = useState([
    {
      date: "Jan 21",
      fullDate: "21 January, 2024",
      tasks: [
        { id: 1, project: "Homepage Development", hours: 4 },
        { id: 2, project: "Homepage Development", hours: 4 },
      ],
    },
    {
      date: "Jan 22",
      fullDate: "22 January, 2024",
      tasks: [
        { id: 3, project: "Homepage Development", hours: 4 },
        { id: 4, project: "Homepage Development", hours: 4 },
        { id: 5, project: "Homepage Development", hours: 4 },
      ],
    },
    {
      date: "Jan 23",
      fullDate: "23 January, 2024",
      tasks: [
        { id: 6, project: "Homepage Development", hours: 4 },
        { id: 7, project: "Homepage Development", hours: 4 },
        { id: 8, project: "Homepage Development", hours: 4 },
      ],
    },
    {
      date: "Jan 24",
      fullDate: "24 January, 2024",
      tasks: [
        { id: 9, project: "Homepage Development", hours: 4 },
        { id: 10, project: "Homepage Development", hours: 4 },
        { id: 11, project: "Homepage Development", hours: 4 },
      ],
    },
    {
      date: "Jan 25",
      fullDate: "25 January, 2024",
      tasks: [
        { id: 12, project: "Homepage Development", hours: 0 },
      ],
    },
  ]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAddTask = (taskData: { project: string; hours: number }) => {
    setWeeklyTasks((prevTasks) =>
      prevTasks.map((day) => {
        if (day.date === openModalForDay) {
          const newId = Math.max(...day.tasks.map((t) => t.id), 0) + 1;
          return {
            ...day,
            tasks: [
              ...day.tasks,
              {
                id: newId,
                project: taskData.project,
                hours: taskData.hours,
              },
            ],
          };
        }
        return day;
      })
    );
    setOpenModalForDay(null);
  };

  const handleDeleteTask = (dayDate: string, taskId: number) => {
    setWeeklyTasks((prevTasks) =>
      prevTasks.map((day) => {
        if (day.date === dayDate) {
          return {
            ...day,
            tasks: day.tasks.filter((task) => task.id !== taskId),
          };
        }
        return day;
      })
    );
    setOpenDropdown(null);
  };

  const handleEditTask = (taskData: { project: string; hours: number }) => {
    if (!editingTask) return;

    setWeeklyTasks((prevTasks) =>
      prevTasks.map((day) => {
        if (day.date === editingTask.dayDate) {
          return {
            ...day,
            tasks: day.tasks.map((task) =>
              task.id === editingTask.taskId
                ? { ...task, project: taskData.project, hours: taskData.hours }
                : task
            ),
          };
        }
        return day;
      })
    );
    setEditingTask(null);
  };

  const getTaskForEditing = () => {
    if (!editingTask) return null;
    for (const day of weeklyTasks) {
      if (day.date === editingTask.dayDate) {
        const task = day.tasks.find((t) => t.id === editingTask.taskId);
        return task || null;
      }
    }
    return null;
  };

  const totalHours = weeklyTasks.reduce((sum, day) => sum + day.tasks.reduce((daySum, task) => daySum + task.hours, 0), 0);
  const targetHours = 40;

  return (
    <main>
      <Navbar />
      <div className="max-w-4xl mx-auto min-h-screen p-6">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-xl border bg-white p-6 shadow-sm"
        >
          {/* Header */}
          <div className="mb-8 flex items-start justify-between md:flex-row flex-col md:gap-0 gap-5">
            <div>
              <h1 className="md:mb-6 mb-2 md:text-2xl text-xl font-bold text-[#111928]">
                This week's timesheet
              </h1>
              <p className="text-sm text-[#6B7280] font-normal">{date}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-[#111928]">{totalHours}/{targetHours} hrs</p>
              <div className="mt-2 w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full  bg-[#FF8A4C] transition-all"
                  style={{ width: `${(totalHours / targetHours) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-[#6B7280] mt-1">100%</p>
            </div>
          </div>

          {/* Daily Tasks */}
          <div className="space-y-6">
            {weeklyTasks.map((day, dayIndex) => {
              const dayTotal = day.tasks.reduce((sum, task) => sum + task.hours, 0);

              return (
                <motion.div
                  key={day.date}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: dayIndex * 0.1 }}
                >
                  <h3 className="mb-4 text-lg capitalize font-semibold text-[#111928]">{day.date} </h3>

                  <div className="space-y-2">
                    {day.tasks.map((task, taskIndex) => (
                      <motion.div
                        key={task.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: dayIndex * 0.1 + taskIndex * 0.05 }}
                        className="flex items-center justify-between rounded-lg border border-[#E5E7EB]  md:px-4 px-2 py-2 hover:bg-gray-50 transition md:flex-row flex-col md:gap-0 gap-5"
                      >
                        <div className="flex-1">
                          <p className=" capitalize md:text-base text-sm font-medium text-[#111928]">
                            {task.project}
                          </p>
                         
                        </div>

                        <div className="flex items-center gap-3">
                             <p className="text-sm font-normal  text-[#9CA3AF] ">{task.hours} hrs</p>
                          <a
                            href="#"
                            className="text-xs capitalize font-medium text-[#1E429F] hover:text-blue-700 bg-[#E1EFFE] py-1 px-2.5 rounded-md"
                          >
                            Project Name
                          </a>

                          <div ref={dropdownRef} className="relative">
                            <button
                              onClick={() => setOpenDropdown(openDropdown === task.id ? null : task.id)}
                              className="text-[#6B7280] hover:text-[#111928] p-1"
                            >
                              ⋯
                            </button>

                            <AnimatePresence>
                              {openDropdown === task.id && (
                                <motion.div
                                  initial={{ opacity: 0, y: -10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -10 }}
                                  className="absolute right-0 mt-2 w-32 rounded-md bg-white shadow-md border border-[#E5E7EB] z-10"
                                >
                                  <button 
                                    onClick={() => {
                                      setEditingTask({ dayDate: day.date, taskId: task.id });
                                      setOpenDropdown(null);
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 text-[#6B7280] hover:text-[#111928] border-b border-[#E5E7EB]">
                                    Edit
                                  </button>
                                  <button 
                                    onClick={() => handleDeleteTask(day.date, task.id)}
                                    className="w-full px-4 py-2 text-left text-sm hover:bg-red-50 text-red-500 hover:text-red-700">
                                    Delete
                                  </button>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    <button 
                      onClick={() => setOpenModalForDay(day.date)}
                      className="mt-2 md:text-base text-sm  text-center font-medium text-[#1A56DB] bg-[#E1EFFE] py-2.5 w-full hover:text-blue-700  rounded-lg border border-dashed">
                      + Add new task
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Action Button */}
          <div className="mt-8 flex gap-3">
            <button
              onClick={() => router.back()}
              className="rounded-lg border border-[#D1D5DB] px-6 py-3 font-medium text-[#6B7280] transition hover:bg-gray-50"
            >
              Back
            </button>
          </div>
        </motion.div>

        <Footer />
      </div>

      <AddTaskModal
        isOpen={openModalForDay !== null || editingTask !== null}
        onClose={() => {
          setOpenModalForDay(null);
          setEditingTask(null);
        }}
        dayDate={openModalForDay || editingTask?.dayDate || ""}
        onAddTask={editingTask ? handleEditTask : handleAddTask}
        isEditing={editingTask !== null}
        editingTaskData={editingTask ? getTaskForEditing() : null}
      />
    </main>
  );
}

export default function TimesheetDetailsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}> 
      <TimesheetDetailsContent />
    </Suspense>
  );
}
