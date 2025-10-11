"use client";
import { LeaveTypeSettingResponse } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { LeaveTypeForm, leaveTypeSchema } from "./schema";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: LeaveTypeForm) => Promise<void> | void;
  initialData?: LeaveTypeSettingResponse | null;
  serverError?: string | null;
}

export function LeaveTypeSettingModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  serverError,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LeaveTypeForm>({
    resolver: zodResolver(leaveTypeSchema),
    defaultValues: {
      name: "",
      maxDaysPerYear: 0,
      carryForwardAllowed: false,
      requiresApproval: false,
    },
  });

  // reset form when modal opens / initialData changes
  useEffect(() => {
    reset(
      initialData
        ? {
            name: initialData.name,
            maxDaysPerYear: initialData.maxDaysPerYear,
            carryForwardAllowed: initialData.carryForwardAllowed,
            requiresApproval: initialData.requiresApproval,
          }
        : {
            name: "",
            maxDaysPerYear: 0,
            carryForwardAllowed: false,
            requiresApproval: false,
          }
    );
  }, [initialData, reset, isOpen]);

  // optional: map server validation errors to fields
  // call setError({ name: 'leaveType', message: '...' }) if needed

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0  bg-white/20 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white p-6 rounded-xl shadow-lg max-w-sm w-full"
        >
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div
              role="dialog"
              aria-modal="true"
              className="bg-white rounded-lg shadow p-6 w-full max-w-md"
            >
              <h2 className="text-lg font-semibold mb-4">
                {initialData ? "Edit Leave Type" : "Create Leave Type"}
              </h2>

              <form
                onSubmit={handleSubmit(async (data) => {
                  try {
                    await onSubmit(data);
                  } catch (err: any) {
                    // example: if API returns { field: 'leaveType', message: 'taken' }
                    if (err?.response?.data?.errors) {
                      // adapt to your backend error shape
                      for (const e of err.response.data.errors) {
                        setError(e.field as keyof LeaveTypeForm, {
                          message: e.message,
                        });
                      }
                    } else if (err?.message) {
                      // fallback generic fieldless error: set on leaveType for visibility
                      setError("leaveType", { message: err.message });
                    }
                  }
                })}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium">
                    Leave Type
                  </label>
                  <input
                    {...register("name")}
                    className="mt-1 block w-full border rounded p-2"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium">
                    Max Days Per Year
                  </label>
                  <input
                    type="number"
                    {...register("maxDaysPerYear", { valueAsNumber: true })}
                    min={0}
                    className="mt-1 block w-full border rounded p-2"
                    aria-invalid={!!errors.maxDaysPerYear}
                  />
                  {errors.maxDaysPerYear && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.maxDaysPerYear.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      {...register("carryForwardAllowed")}
                    />
                    <span>Carry Forward Allowed</span>
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="checkbox" {...register("requiresApproval")} />
                    <span>Requires Approval</span>
                  </label>
                </div>

                {serverError && <p className="text-red-600">{serverError}</p>}

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3 py-1 rounded bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-1 rounded bg-blue-600 text-white disabled:opacity-60"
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
