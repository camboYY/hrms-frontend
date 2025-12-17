"use client";
import {
  useApproveLeaveMutation,
  useGetEmployeesByManagerQuery,
  useRejectLeaveMutation,
} from "@/store";
import { useAuthUserId } from "@/store/helpers";
import { useState } from "react";
import toast from "react-hot-toast";
import { ConfirmModal } from "./components";

export default function PendingLeaveRequestsPage() {
  const userId = useAuthUserId();
  const { data, isLoading, error, refetch } = useGetEmployeesByManagerQuery(
    userId ?? 0
  );

  const [approveLeave] = useApproveLeaveMutation();
  const [rejectLeave] = useRejectLeaveMutation();

  const [confirm, setConfirm] = useState<{
    id: number;
    action: "approve" | "reject";
  } | null>(null);

  if (isLoading) return <p>Loading pending requests...</p>;
  if (error) return <p className="text-red-600">Failed to load requests</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Pending Leave Requests</h1>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Employee ID</th>
              <th className="p-2 border">Leave Type</th>
              <th className="p-2 border">Start Date</th>
              <th className="p-2 border">End Date</th>
              <th className="p-2 border">Reason</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((leave) => (
              <tr key={leave.id} className="hover:bg-gray-50">
                <td className="p-2 border">{leave.employeeId}</td>
                <td className="p-2 border">{leave.leaveTypeId}</td>
                <td className="p-2 border">{leave.startDate}</td>
                <td className="p-2 border">{leave.endDate}</td>
                <td className="p-2 border">{leave.reason}</td>
                <td className="p-2 border space-x-2">
                  <button
                    onClick={() =>
                      setConfirm({ id: leave.id, action: "approve" })
                    }
                    className="px-2 py-1 bg-green-600 text-white rounded"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() =>
                      setConfirm({ id: leave.id, action: "reject" })
                    }
                    className="px-2 py-1 bg-red-600 text-white rounded"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Confirm Modal */}
      {confirm && (
        <ConfirmModal
          open={true}
          onClose={() => setConfirm(null)}
          message={`Are you sure you want to ${
            confirm.action === "approve" ? "approve" : "reject"
          } this leave request?`}
          onConfirm={async () => {
            try {
              if (confirm.action === "approve") {
                await approveLeave({
                  id: confirm.id,
                  approverId: userId,
                }).unwrap();
                toast.success("✅ Leave approved");
              } else {
                await rejectLeave({
                  id: confirm.id,
                  approverId: userId,
                }).unwrap();
                toast.success("❌ Leave rejected");
              }
              refetch();
              setConfirm(null);
            } catch (err: any) {
              toast.error(err?.data?.message || "Failed to update request");
            }
          }}
        />
      )}
    </div>
  );
}
