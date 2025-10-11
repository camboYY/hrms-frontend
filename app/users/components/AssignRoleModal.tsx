"use client";
import { useAssignRoleMutation, useGetRolesQuery } from "@/store";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";

interface AssignRoleModalProps {
  userId: number;
  onClose: () => void;
  onSuccess: () => void;
}

export function AssignRoleModal({
  userId,
  onClose,
  onSuccess,
}: AssignRoleModalProps) {
  const [roleId, setRoleId] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const [assignRole] = useAssignRoleMutation();
  const { data: roles, isLoading: rolesLoading } = useGetRolesQuery();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await assignRole({ userId, roleId }).unwrap();
      toast.success("✅ Role assigned successfully!");
      onSuccess();
    } catch (err: any) {
      toast.error(err?.data?.message || "❌ Failed to assign role");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {userId && (
        <motion.div
          className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -30 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md"
          >
            <h2 className="text-xl font-bold mb-4 text-center">Assign Role</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <select
                value={roleId || ""}
                onChange={(e) => setRoleId(+e.target.value)}
                className="w-full border rounded p-2"
                required
                disabled={rolesLoading}
              >
                <option value="" disabled>
                  {rolesLoading ? "Loading roles..." : "Select a role"}
                </option>
                {roles?.map((role: { id: number; name: string }) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
                >
                  {loading ? "Assigning..." : "Assign"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
