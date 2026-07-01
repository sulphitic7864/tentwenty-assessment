"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import type { FormEvent } from "react";

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  dayDate: string;
  onAddTask: (taskData: { project: string; hours: number }) => void;
  isEditing?: boolean;
  editingTaskData?: { id: number; project: string; hours: number } | null;
}

export default function AddTaskModal({ 
  isOpen, 
  onClose, 
  dayDate, 
  onAddTask, 
  isEditing = false,
  editingTaskData = null
}: AddTaskModalProps) {
  const [project, setProject] = useState("");
  const [typeOfWork, setTypeOfWork] = useState("");
  const [description, setDescription] = useState("");
  const [hours, setHours] = useState(12);
  const [errors, setErrors] = useState({
    project: "",
    typeOfWork: "",
    description: "",
    hours: "",
  });

  useEffect(() => {
    if (isEditing && editingTaskData) {
      setProject(editingTaskData.project);
      setHours(editingTaskData.hours);
      setTypeOfWork("");
    } else {
      setProject("");
      setTypeOfWork("");
      setDescription("");
      setHours(12);
    }
    setErrors({ project: "", typeOfWork: "", description: "", hours: "" });
  }, [isEditing, editingTaskData, isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors = {
      project: project.trim() ? "" : "Project name is required",
      typeOfWork: typeOfWork.trim() ? "" : "Type of work is required",
      description: description.trim() ? "" : "Task description is required",
      hours: hours > 0 ? "" : "Hours must be greater than 0",
    };

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    onAddTask({
      project: project.trim(),
      hours,
    });

    setProject("");
    setTypeOfWork("");
    setDescription("");
    setHours(12);
    setErrors({ project: "", typeOfWork: "", description: "", hours: "" });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-md bg-white rounded-lg shadow-lg z-50"
          >
            <div className="md:p-6 p-2">
              {/* Header */}
              <div className="flex items-center justify-between md:mb-6 mb-2">
                <h2 className="text-lg font-semibold text-[#111928]">
                  {isEditing ? "Edit Entry" : "Add New Entry"}
                </h2>
                <button
                  onClick={onClose}
                  className="cursor-pointer text-[#6B7280] hover:text-[#111928] text-2xl leading-none"
                >
                  ×
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="md:space-y-4 space-y-2">
                {/* Select Project */}
                <div>
                  <label className="block text-sm font-medium text-[#111928] mb-2">
                    Select Project <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text"
                    value={project}
                    onChange={(e) => {
                      setProject(e.target.value);
                      if (errors.project) setErrors((prev) => ({ ...prev, project: "" }));
                    }}
                    placeholder="Enter project name"
                    className="w-full px-3 py-2 border border-[#D1D5DB] rounded-md text-sm text-[#6B7280] focus:outline-none focus:border-[#1A56DB]"
                  />
                  {errors.project ? <p className="mt-1 text-xs text-red-500">{errors.project}</p> : null}
                </div>

                {/* Type of Work */}
                <div>
                  <label className="block text-sm font-medium text-[#111928] mb-2">
                    Type of Work <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text"
                    value={typeOfWork}
                    onChange={(e) => {
                      setTypeOfWork(e.target.value);
                      if (errors.typeOfWork) setErrors((prev) => ({ ...prev, typeOfWork: "" }));
                    }}
                    placeholder="Enter type of work"
                    className="w-full px-3 py-2 border border-[#D1D5DB] rounded-md text-sm text-[#6B7280] focus:outline-none focus:border-[#1A56DB]"
                  />
                  {errors.typeOfWork ? <p className="mt-1 text-xs text-red-500">{errors.typeOfWork}</p> : null}
                </div>

                {/* Task Description */}
                <div>
                  <label className="block text-sm font-medium text-[#111928] mb-2">
                    Task description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (errors.description) setErrors((prev) => ({ ...prev, description: "" }));
                    }}
                    placeholder="Write text here..."
                    className="w-full px-3 py-2 border border-[#D1D5DB] rounded-md text-sm text-[#6B7280] focus:outline-none focus:border-[#1A56DB] resize-none h-24"
                  />
                  {errors.description ? <p className="mt-1 text-xs text-red-500">{errors.description}</p> : null}
                  <p className="text-xs text-[#9CA3AF] mt-1">A note for extra info</p>
                </div>

                {/* Hours */}
                <div>
                  <label className="block text-sm font-medium text-[#111928] mb-2">
                    Hours <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button 
                      type="button" 
                      onClick={() => {
                        setHours(Math.max(0, hours - 1));
                        if (errors.hours) setErrors((prev) => ({ ...prev, hours: "" }));
                      }}
                      className="w-12 cursor-pointer p-2 border border-[#D1D5DB] rounded-md text-[#6B7280] hover:bg-gray-50">
                      −
                    </button>
                    <input
                      type="number"
                      value={hours}
                      onChange={(e) => {
                        const nextHours = Math.max(0, parseInt(e.target.value) || 0);
                        setHours(nextHours);
                        if (errors.hours) setErrors((prev) => ({ ...prev, hours: "" }));
                      }}
                      className="w-12 p-2.5 border border-[#D1D5DB] rounded-md text-center text-sm text-[#6B7280] focus:outline-none focus:border-[#1A56DB]"
                    />
                    <button 
                      type="button"
                      onClick={() => {
                        setHours(hours + 1);
                        if (errors.hours) setErrors((prev) => ({ ...prev, hours: "" }));
                      }}
                      className="cursor-pointer p-2 w-12 border border-[#D1D5DB] rounded-md text-[#6B7280] hover:bg-gray-50">
                      +
                    </button>
                  </div>
                  {errors.hours ? <p className="mt-1 text-xs text-red-500">{errors.hours}</p> : null}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-6">
                  <button
                    type="submit"
                    className="flex-1 cursor-pointer bg-[#1A56DB] text-white md:py-2.5 py-1 rounded-lg font-medium hover:bg-blue-700 transition"
                  >
                    {isEditing ? "Update entry" : "Add entry"}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer px-6 md:py-2.5 py-1 border border-[#D1D5DB] rounded-lg font-medium text-[#6B7280] hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
