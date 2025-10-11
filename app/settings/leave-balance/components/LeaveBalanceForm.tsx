"use client";
import { LeaveBalance } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { z } from "zod";

interface Props {
  initialData?: LeaveBalance;
  onSubmit: (data: LeaveBalance) => void;
  onClose: () => void;
  employees: { id: number; name?: string }[];
  leaveTypes: { id: number; leaveType: string }[];
}

// Zod schema for validation
const leaveBalanceSchema = z.object({
  employeeId: z.number().min(1, "Employee is required"),
  leaveTypeId: z.number().min(1, "Leave Type is required"),
  allocatedDays: z.number().min(0, "Allocated days must be ≥ 0"),
  usedDays: z.number().min(0, "Used days must be ≥ 0"),
  remainingDays: z.number().min(0, "Remaining days must be ≥ 0"),
});

type FormData = z.infer<typeof leaveBalanceSchema>;

export function LeaveBalanceForm({
  initialData,
  onSubmit,
  onClose,
  employees,
  leaveTypes,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(leaveBalanceSchema),
    defaultValues: {
      employeeId: 0,
      leaveTypeId: 0,
      allocatedDays: 0,
      usedDays: 0,
      remainingDays: 0,
    },
  });

  const employeeOptions = employees.map((emp) => ({
    value: emp.id,
    label: emp.name || `Employee ${emp.id}`,
  }));

  const leaveTypeOptions = leaveTypes.map((lt) => ({
    value: lt.id,
    label: lt.leaveType,
  }));

  useEffect(() => {
    if (initialData) reset(initialData);
  }, [initialData, reset]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-white/20 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded p-6 w-80 shadow"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="fixed inset-0 flex items-center justify-center">
            <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
              <h2 className="text-lg font-bold mb-4">
                {initialData ? "Edit Leave Balance" : "Add Leave Balance"}
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Employee Dropdown */}
                <div>
                  <Controller
                    name="employeeId"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={employeeOptions}
                        placeholder="Select Employee"
                        value={employeeOptions.find(
                          (opt) => opt.value === field.value
                        )}
                        onChange={(val) => field.onChange(val?.value ?? 0)}
                      />
                    )}
                  />
                  {errors.employeeId && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.employeeId.message}
                    </p>
                  )}
                </div>

                {/* Leave Type Dropdown */}
                <div>
                  <Controller
                    name="leaveTypeId"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={leaveTypeOptions}
                        placeholder="Select Leave Type"
                        value={leaveTypeOptions.find(
                          (opt) => opt.value === field.value
                        )}
                        onChange={(val) => field.onChange(val?.value ?? 0)}
                      />
                    )}
                  />
                  {errors.leaveTypeId && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.leaveTypeId.message}
                    </p>
                  )}
                </div>

                {/* Numeric fields */}
                {["allocatedDays", "usedDays", "remainingDays"].map((field) => (
                  <div key={field}>
                    <input
                      type="number"
                      {...register(field as keyof FormData, {
                        valueAsNumber: true,
                      })}
                      placeholder={field.replace(/([A-Z])/g, " $1")}
                      className="border border-gray-300 rounded-md p-2 w-full text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    {errors[field as keyof FormData] && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors[field as keyof FormData]?.message}
                      </p>
                    )}
                  </div>
                ))}

                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    className="px-4 py-2 bg-gray-300 rounded"
                    onClick={onClose}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                  >
                    {initialData ? "Update" : "Create"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
