"use client";

import {
  LeaveResponse,
  useCancelLeaveMutation,
  useCreateLeaveMutation,
  useGetLeaveByEmployeeIdQuery,
  useGetLeaveTypeSettingsQuery,
} from "@/store";
import { useAuthUserId } from "@/store/helpers";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function LeaveRequestsPage() {
  const [showModal, setShowModal] = useState(false);
  const userId = useAuthUserId();
  const [leaveToCancel, setLeaveToCancel] = useState<LeaveResponse | null>(
    null
  );

  const {
    data: leaveRequests,
    refetch,
    isLoading,
  } = useGetLeaveByEmployeeIdQuery(
    {
      employeeId: userId ?? 0,
    },
    {
      refetchOnMountOrArgChange: true,
    }
  );

  const { data: leaveTypes, isLoading: isLoadingLeaveTypes } =
    useGetLeaveTypeSettingsQuery({
      page: 0,
      size: 100,
    });
  const [createLeave, { isLoading: isSubmitting }] = useCreateLeaveMutation();
  const [cancelLeave] = useCancelLeaveMutation(); // if exists

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeaveResponse>();

  const handleCancelLeave = (leave: LeaveResponse) => {
    setLeaveToCancel(leave);
  };

  const confirmCancelLeave = async () => {
    if (!leaveToCancel) return;

    try {
      // Assuming you have a deleteLeave mutation
      await cancelLeave(leaveToCancel.id).unwrap();
      toast.success("Leave request cancelled!");
      setLeaveToCancel(null);
      refetch();
    } catch (err) {
      toast.error("Failed to cancel leave request" + err.data.leaveType);
    }
  };

  const onSubmit = async (data: Partial<LeaveResponse>) => {
    try {
      const payload = {
        ...data,
        employeeId: userId,
        leaveType: data.leaveType?.split("|")[1],
        leaveTypeId: Number(data?.leaveType?.split("|")[0]),
      };
      await createLeave(payload).unwrap(); // call the API
      reset(); // reset form fields
      refetch(); // refresh the list
      toast.success("Leave request submitted!");
    } catch (err) {
      toast.error("Failed to submit leave request: " + err);
      console.info(err);
      // optionally show error message
    } finally {
      setShowModal(false); // close modal
    }
  };

  const statusColors: Record<string, string> = {
    APPOVED: "bg-green-100 text-green-700",
    PENDING: "bg-yellow-100 text-yellow-700",
    REJECTED: "bg-red-100 text-red-700",
    CANCELLED: "bg-gray-100 text-gray-700",
  };

  if (isLoading) return <p>Loading...</p>;
  if (isLoadingLeaveTypes) return <p>Loading leave types...</p>;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Leave Requests</h1>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 coursor-pointer"
        >
          + New Leave
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                Employee ID
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                Leave Type
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                Reason
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                Start Date
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                End Date
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                Status
              </th>
              <th className="px-6 py-3 text-right text-sm font-medium text-gray-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {!!leaveRequests &&
              leaveRequests?.map((leave) => (
                <tr key={leave.id}>
                  <td className="px-6 py-4">{leave.employeeId}</td>
                  <td className="px-6 py-4">{leave.leaveTypeName}</td>
                  <td className="px-6 py-4">{leave.reason}</td>
                  <td className="px-6 py-4">{leave.startDate}</td>
                  <td className="px-6 py-4">{leave.endDate}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${
                        statusColors[leave.status]
                      }`}
                    >
                      {leave.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {leave.status === "PENDING" && (
                      <button
                        onClick={() => handleCancelLeave(leave)}
                        className="text-red-600 hover:text-red-800 hover:bg-gray-10 px-4 py-2 bg-gray-100 rounded-sm cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50">
          {/* Transparent Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowModal(false)}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md p-6 z-10">
            <h2 className="text-lg font-semibold mb-4">New Leave Request</h2>

            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Type
                </label>
                <select
                  {...register("leaveType", {
                    required: "Leave type is required",
                  })}
                  className="w-full border rounded px-3 py-2"
                >
                  {leaveTypes?.content?.map((type) => (
                    <option key={type.id} value={type.id + "|" + type.name}>
                      {type.name}
                    </option>
                  ))}
                </select>
                {errors.leaveType && (
                  <p className="text-red-500 text-sm">
                    {errors.leaveType.message}
                  </p>
                )}
              </div>

              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700">
                    Start Date
                  </label>
                  <input
                    type="date"
                    {...register("startDate", {
                      required: "Start date is required",
                    })}
                    className="w-full border rounded px-3 py-2"
                  />
                  {errors.startDate && (
                    <p className="text-red-500 text-sm">
                      {errors.startDate.message}
                    </p>
                  )}
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700">
                    End Date
                  </label>
                  <input
                    type="date"
                    {...register("endDate", {
                      required: "End date is required",
                    })}
                    className="w-full border rounded px-3 py-2"
                  />
                  {errors.endDate && (
                    <p className="text-red-500 text-sm">
                      {errors.endDate.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Reason <span className="text-gray-400">(optional)</span>
                </label>
                <input
                  type="text"
                  {...register("reason")}
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  className="px-4 py-2 bg-gray-200 rounded-lg"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {leaveToCancel && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
            <h2 className="text-lg font-semibold mb-4">Confirm Cancellation</h2>
            <p className="mb-6">
              Are you sure you want to cancel the leave request for{" "}
              <strong>{leaveToCancel.leaveType}</strong> from{" "}
              <strong>{leaveToCancel.startDate}</strong> to{" "}
              <strong>{leaveToCancel.endDate}</strong>?
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setLeaveToCancel(null)}
                className="px-4 py-2 bg-gray-200 rounded-lg"
              >
                No
              </button>
              <button
                onClick={confirmCancelLeave}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
