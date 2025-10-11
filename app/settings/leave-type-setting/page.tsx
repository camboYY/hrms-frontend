"use client";
import {
  LeaveTypeSettingRequest,
  LeaveTypeSettingResponse,
  useCreateLeaveTypeSettingMutation,
  useDeleteLeaveTypeSettingMutation,
  useGetLeaveTypeSettingsQuery,
  useUpdateLeaveTypeSettingMutation,
} from "@/store";
import { debounce } from "@/store/utils";
import { useMemo, useState } from "react";
import { ConfirmModal, LeaveTypeSettingModal } from "./components";

export default function LeaveTypeSettingsPage() {
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [filter, setFilter] = useState("");
  // New state to hold the debounced filter value
  const [debouncedFilter, setDebouncedFilter] = useState(filter);

  // Create a debounced setter for filter
  const debouncedSetFilter = useMemo(
    () => debounce(setDebouncedFilter, 500),
    []
  );

  // Update debouncedFilter only after user stops typing for 500ms
  const onFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(e.target.value);
    debouncedSetFilter(e.target.value);
  };

  // Use the debouncedFilter in your API query instead of the immediate filter
  const { data, isLoading, refetch } = useGetLeaveTypeSettingsQuery({
    page,
    size,
    leaveType: debouncedFilter.toUpperCase(),
  });

  const [createLeave] = useCreateLeaveTypeSettingMutation();
  const [updateLeave] = useUpdateLeaveTypeSettingMutation();
  const [deleteLeave] = useDeleteLeaveTypeSettingMutation();

  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState<LeaveTypeSettingResponse | null>(
    null
  );
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const openCreate = () => {
    setEditData(null);
    setServerError(null);
    setModalOpen(true);
  };

  const openEdit = (item: LeaveTypeSettingResponse) => {
    setEditData(item);
    setServerError(null);
    setModalOpen(true);
  };

  async function handleSubmit(form: LeaveTypeSettingRequest) {
    setServerError(null);
    try {
      if (editData) {
        await updateLeave({ id: editData.id, data: form }).unwrap();
      } else {
        await createLeave(form).unwrap();
      }
      setModalOpen(false);
      refetch();
    } catch (err: any) {
      // handle generic server error message
      const msg =
        err?.data?.message ||
        err?.data?.error ||
        err?.message ||
        "Failed to save";
      setServerError(String(msg));
      // rethrow so modal component can map field errors if you want
      throw err;
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteId) return;
    try {
      await deleteLeave(deleteId).unwrap();
      setDeleteId(null);
      refetch();
    } catch (err) {
      // show toast or inline message
      console.error("delete failed", err);
    }
  }

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <input
          className="border rounded px-3 py-2"
          placeholder="Filter by leave type"
          value={filter}
          onChange={onFilterChange}
        />
        <button
          onClick={openCreate}
          className="px-4 py-2 cursor-pointer bg-blue-600 text-white rounded"
        >
          Create
        </button>
      </div>

      <table className="w-full bg-white shadow rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-gray-50">
            <th className=" px-4 py-2">Leave Type</th>
            <th className=" px-4 py-2">Max Days</th>
            <th className=" px-4 py-2">Carry Forward</th>
            <th className=" px-4 py-2">Requires Approval</th>
            <th className=" px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.content?.length ? (
            data.content.map((row) => (
              <tr key={row.id}>
                <td className=" text-center px-4 py-2">{row.name}</td>
                <td className="text-center px-4 py-2">{row.maxDaysPerYear}</td>
                <td className="text-center px-4 py-2">
                  {row.carryForwardAllowed ? "Yes" : "No"}
                </td>
                <td className="text-center px-4 py-2">
                  {row.requiresApproval ? "Yes" : "No"}
                </td>
                <td className="text-center px-4 py-2">
                  <button
                    onClick={() => openEdit(row)}
                    className="px-2 py-1 bg-blue-600 text-white rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setDeleteId(row.id)}
                    className="px-2 py-1 bg-red-600 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="p-4 text-center">
                No records
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* pagination */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
          disabled={page === 0}
          className={`px-3 py-1 border rounded ${
            page === 0 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-200"
          }`}
        >
          Previous
        </button>

        <span>
          Page {page + 1} of {data?.totalPages || 1}
        </span>

        <button
          onClick={() =>
            setPage((prev) => Math.min(prev + 1, (data?.totalPages || 1) - 1))
          }
          disabled={page >= (data?.totalPages || 1) - 1}
          className={`px-3 py-1 border rounded ${
            page >= (data?.totalPages || 1) - 1
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-gray-200"
          }`}
        >
          Next
        </button>
      </div>

      <LeaveTypeSettingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editData ?? undefined}
        serverError={serverError}
      />

      <ConfirmModal
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        message="Are you sure you want to delete this leave type?"
      />
    </div>
  );
}
