"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState, useRef, useEffect } from "react";
import Navbar from "../../../components/ui/Navbar";
import Footer from "../../../components/ui/Footer";
import AddTaskModal from "../../../components/modal/AddTaskModal";
import type { WeeklyEntryDay } from "../../../lib/mockData";

function TimesheetDetailsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const week = searchParams.get("week") || "";
  const date = searchParams.get("date") || "";
  const status = (searchParams.get("status") || "") as "Completed" | "Incomplete" | "Missing";

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openModalForDay, setOpenModalForDay] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<{ dayDate: string; taskId: number } | null>(null);
  const [weeklyTasks, setWeeklyTasks] = useState<WeeklyEntryDay[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadTasks() {
      if (!week) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch(`/api/timesheets/${week}`);
        if (!response.ok) {
          throw new Error("Unable to load weekly tasks");
        }

        const result = await response.json();
        setWeeklyTasks(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load weekly tasks");
      } finally {
        setIsLoading(false);
      }
    }

    loadTasks();
  }, [week]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as HTMLElement;
      if (!target.closest(".dropdown-wrapper")) {
        setOpenDropdown(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const refreshTasks = async () => {
    const response = await fetch(`/api/timesheets/${week}`);
    if (!response.ok) {
      throw new Error("Unable to refresh weekly tasks");
    }

    const result = await response.json();
    setWeeklyTasks(result);
  };

  const handleAddTask = async (taskData: { project: string; hours: number }) => {
    try {
      const response = await fetch(`/api/timesheets/${week}/actions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dayDate: openModalForDay, project: taskData.project, hours: taskData.hours }),
      });

      if (!response.ok) {
        throw new Error("Unable to add task");
      }

      await refreshTasks();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to add task");
    } finally {
      setOpenModalForDay(null);
    }
  };

  const handleDeleteTask = async (dayDate: string, taskId: number) => {
    try {
      const response = await fetch(`/api/timesheets/${week}/actions`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dayDate, taskId }),
      });

      if (!response.ok) {
        throw new Error("Unable to delete task");
      }

      await refreshTasks();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete task");
    } finally {
      setOpenDropdown(null);
    }
  };

  const handleEditTask = async (taskData: { project: string; hours: number }) => {
    if (!editingTask) return;

    try {
      const response = await fetch(`/api/timesheets/${week}/actions`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dayDate: editingTask.dayDate, taskId: editingTask.taskId, project: taskData.project, hours: taskData.hours }),
      });

      if (!response.ok) {
        throw new Error("Unable to update task");
      }

      await refreshTasks();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update task");
    } finally {
      setEditingTask(null);
    }
  };

  const getTaskForEditing = () => {
    if (!editingTask) return null;
    for (const day of weeklyTasks) {
      if (day.date === editingTask.dayDate) {
        const task = day.tasks.find((t: { id: number }) => t.id === editingTask.taskId);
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

          {error ? <p className="mb-4 text-sm text-red-500">{error}</p> : null}

          {/* Daily Tasks */}
          <div className="space-y-6">
            {isLoading ? (
              <p className="text-sm text-[#6B7280]">Loading weekly tasks…</p>
            ) : weeklyTasks.length === 0 ? (
              <p className="text-sm text-[#6B7280]">No tasks found for this week yet.</p>
            ) : weeklyTasks.map((day, dayIndex) => {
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

                          <div className="relative dropdown-wrapper">
                            <button
                              onClick={() => {
                                const key = `${day.date}:${task.id}`;
                                setOpenDropdown(openDropdown === key ? null : key);
                              }}
                              className="text-[#6B7280] hover:text-[#111928] p-1"
                            >
                              ⋯
                            </button>

                            <AnimatePresence>
                              {openDropdown === `${day.date}:${task.id}` && (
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
