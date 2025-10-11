"use client";

import {
  Permission,
  useCreatePermissionMutation,
  useDeletePermissionMutation,
  useGetPermissionsQuery,
  useUpdatePermissionMutation,
} from "@/store";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export default function PermissionsPage() {
  const { data, isLoading } = useGetPermissionsQuery();
  const [createPermission] = useCreatePermissionMutation();
  const [updatePermission] = useUpdatePermissionMutation();
  const [deletePermission] = useDeletePermissionMutation();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Permission | null>(null);
  const [name, setName] = useState("");

  const openCreate = () => {
    setEditing(null);
    setName("");
    setModalOpen(true);
  };

  const openEdit = (perm: Permission) => {
    setEditing(perm);
    setName(perm.name);
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (editing) {
      await updatePermission({ id: editing.id, name }).unwrap();
    } else {
      await createPermission({ name }).unwrap();
    }
    setModalOpen(false);
  };

  const handleDelete = async (id: number) => {
    await deletePermission(id).unwrap();
  };

  if (isLoading) return <div>Loading…</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Permissions</h1>
        <button
          onClick={openCreate}
          className="px-3 py-2 bg-blue-600 text-white rounded-lg shadow"
        >
          + New Permission
        </button>
      </div>

      <ul className="space-y-2">
        {data?.map((p) => (
          <li
            key={p.id}
            className="flex justify-between items-center p-3 bg-gray-100 rounded-lg"
          >
            <span>{p.name}</span>
            <div className="space-x-2">
              <button
                onClick={() => openEdit(p)}
                className="px-2 py-1 bg-yellow-500 text-white rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="px-2 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-xl shadow-xl p-6 w-96"
            >
              <h2 className="text-lg font-semibold mb-4">
                {editing ? "Edit Permission" : "New Permission"}
              </h2>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Permission name"
                className="w-full border rounded p-2 mb-4"
              />
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setModalOpen(false)}
                  className="px-3 py-1 rounded bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-3 py-1 rounded bg-blue-600 text-white"
                >
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
