"use client";
import {
  LeaveBalance,
  useCreateLeaveBalanceMutation,
  useDeleteLeaveBalanceMutation,
  useGetLeaveBalancesQuery,
  useGetLeaveTypeSettingsQuery,
  useListEmployeesQuery,
  useUpdateLeaveBalanceMutation,
} from "@/store";
import { useState } from "react";
import toast from "react-hot-toast";
import { LeaveBalanceForm } from "./components";

export default function LeaveBalancesPage() {
  const [page, setPage] = useState(0);
  const size = 10;
  const { data, isLoading } = useGetLeaveBalancesQuery({ page, size });
  const { data: empData } = useListEmployeesQuery({ page: 0, size: 100 });
  const { data: leaveTypesData } = useGetLeaveTypeSettingsQuery({
    page: 0,
    size: 100,
  });
  console.log({ empData, data });
  const [deleteLeaveBalance] = useDeleteLeaveBalanceMutation();
  const [createLeaveBalance] = useCreateLeaveBalanceMutation();
  const [updateLeaveBalance] = useUpdateLeaveBalanceMutation();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<LeaveBalance | null>(null);

  if (isLoading) return <p className="p-4">Loading...</p>;

  const handleCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };
  const handleEdit = (lb: LeaveBalance) => {
    setEditing(lb);
    setModalOpen(true);
  };

  const handleSubmit = async (form: LeaveBalance) => {
    try {
      if (editing) {
        await updateLeaveBalance({ id: editing.id!, data: form }).unwrap();
        toast.success("Leave balance updated successfully!");
      } else {
        await createLeaveBalance(form).unwrap();
        toast.success("Leave balance created successfully!");
      }
      setModalOpen(false);
    } catch (error: any) {
      toast.error("Failed to save leave balance.");
      console.error(error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this leave balance?")) return;
    try {
      await deleteLeaveBalance(id).unwrap();
      toast.success("Leave balance deleted successfully!");
    } catch (error: any) {
      toast.error("Failed to delete leave balance.");
      console.error(error);
    }
  };

  const handlePrevious = () => {
    if (page > 0) setPage((p) => p - 1);
  };
  const handleNext = () => {
    if (data && (page + 1) * size < data.totalElements) setPage((p) => p + 1);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Leave Balances</h1>
      <button
        onClick={handleCreate}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        + Add Leave Balance
      </button>

      <table className="bg-white shadow rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Employee ID</th>
            <th className="p-2">Leave Type</th>
            <th className="p-2">Allocated</th>
            <th className="p-2">Used</th>
            <th className="p-2">Remaining</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.content.map((lb) => (
            <tr key={lb.id} className="border-b">
              <td className="p-2">{lb.id}</td>
              <td className="p-2">
                {empData?.content.find((e) => e.userId === lb.employeeId)
                  ?.firstName +
                  " " +
                  empData?.content.find((e) => e.userId === lb.employeeId)
                    ?.lastName || lb.employeeId}
              </td>
              <td className="p-2">
                {leaveTypesData?.content.find((l) => l.id === lb.leaveTypeId)
                  ?.name || lb.leaveTypeId}
              </td>
              <td className="p-2">{lb.allocatedDays}</td>
              <td className="p-2">{lb.usedDays}</td>
              <td className="p-2">{lb.remainingDays}</td>
              <td className="p-2 space-x-2">
                <button
                  className="text-blue-500"
                  onClick={() => handleEdit(lb)}
                >
                  Edit
                </button>
                <button
                  className="text-red-500"
                  onClick={() => handleDelete(lb.id!)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={handlePrevious}
          disabled={page === 0}
          className={`px-4 py-2 rounded ${
            page === 0 ? "bg-gray-300" : "bg-blue-500 text-white"
          }`}
        >
          Previous
        </button>
        <span>
          Page {page + 1} of {Math.ceil((data?.totalElements || 0) / size)}
        </span>
        <button
          onClick={handleNext}
          disabled={data ? (page + 1) * size >= data.totalElements : true}
          className={`px-4 py-2 rounded ${
            data && (page + 1) * size >= data.totalElements
              ? "bg-gray-300"
              : "bg-blue-500 text-white"
          }`}
        >
          Next
        </button>
      </div>

      {modalOpen && (
        <LeaveBalanceForm
          initialData={editing || undefined}
          onSubmit={handleSubmit}
          onClose={() => setModalOpen(false)}
          employees={
            empData?.content.map((e) => ({
              id: e.userId,
              name: `${e.firstName} ${e.lastName}`,
            })) || []
          }
          leaveTypes={
            leaveTypesData?.content.map((l) => ({
              id: l.id,
              leaveType: l.name,
            })) || []
          }
        />
      )}
    </div>
  );
}
