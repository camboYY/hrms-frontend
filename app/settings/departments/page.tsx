"use client";
import {
  useCreateDepartmentMutation,
  useDeleteDepartmentMutation,
  useListDepartmentsQuery,
  useUpdateDepartmentMutation,
} from "@/store";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";

export default function DepartmentsPage() {
  const [page, setPage] = useState(0);
  const size = 10;

  const { data: pagedDepartments, isLoading } = useListDepartmentsQuery({
    page,
    size,
  });
  const [createDepartment] = useCreateDepartmentMutation();
  const [updateDepartment] = useUpdateDepartmentMutation();
  const [deleteDepartment] = useDeleteDepartmentMutation();

  const [form, setForm] = useState({
    id: 0,
    name: "",
    description: "",
    parentId: undefined as number | undefined,
  });
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (form.id) {
        await updateDepartment({ id: form.id, data: form }).unwrap();
      } else {
        await createDepartment({
          name: form.name,
          description: form.description,
          parentId: form.parentId,
        }).unwrap();
      }
      toast.success(
        `Department ${form.id ? "updated" : "created"} successfully`
      );
      setForm({ id: 0, name: "", description: "", parentId: undefined });
    } catch {
      toast.error("Operation failed");
    }
  };

  const handleEdit = (dept: any) => setForm(dept);

  const handleDelete = async (id: number) => {
    try {
      await deleteDepartment(id).unwrap();
      toast.success("Department deleted successfully");
      setDeleteTarget(null);
    } catch {
      toast.error("Failed to delete department");
    }
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Departments</h1>

      {/* Department Form */}
      <form onSubmit={handleSubmit} className="mb-6 space-y-2">
        <input
          className="border p-2 w-full"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="border p-2 w-full"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          className="border p-2 w-full"
          placeholder="Parent ID"
          type="number"
          value={form.parentId || ""}
          onChange={(e) =>
            setForm({ ...form, parentId: Number(e.target.value) })
          }
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {form.id ? "Update" : "Create"}
        </button>
      </form>

      {/* Departments Table */}
      <table className="min-w-full bg-white rounded-lg overflow-hidden  border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
              ID
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
              Name
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
              Description
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
              Parent
            </th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {pagedDepartments?.content.map((dept: any) => (
            <tr key={dept.id} className="border-b">
              <td className="px-6 py-2">{dept.id}</td>
              <td className="px-6 py-2">{dept.name}</td>
              <td className="px-6 py-2">{dept.description}</td>
              <td className="px-6 py-2">{dept.parentId || "-"}</td>
              <td className="px-6 py-2">
                <button
                  className="text-blue-500 mr-2"
                  onClick={() => handleEdit(dept)}
                >
                  Edit
                </button>
                <button
                  className="text-red-500"
                  onClick={() => setDeleteTarget(dept.id)}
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
          className="px-4 py-2 border rounded disabled:opacity-50"
          onClick={() => setPage((p) => Math.max(p - 1, 0))}
          disabled={page === 0}
        >
          Previous
        </button>
        <span>
          Page {pagedDepartments?.page + 1} of {pagedDepartments?.totalPages}
        </span>
        <button
          className="px-4 py-2 border rounded disabled:opacity-50"
          onClick={() =>
            setPage((p) =>
              pagedDepartments && p + 1 < pagedDepartments.totalPages
                ? p + 1
                : p
            )
          }
          disabled={
            pagedDepartments ? page + 1 >= pagedDepartments.totalPages : true
          }
        >
          Next
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-6 rounded-lg shadow-lg w-96"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="text-lg font-bold mb-4">Confirm Delete</h2>
              <p className="mb-4">
                Are you sure you want to delete department ID {deleteTarget}?
              </p>
              <div className="flex justify-end space-x-2">
                <button
                  className="px-4 py-2 border rounded"
                  onClick={() => setDeleteTarget(null)}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                  onClick={() => handleDelete(deleteTarget!)}
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
