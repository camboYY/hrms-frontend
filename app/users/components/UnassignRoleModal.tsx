"use client";
import { useUnassignRoleMutation } from "@/store";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";

interface Role {
  id: number;
  name: string;
}

interface UnassignRoleModalProps {
  userId: number;
  roles: Role[]; // changed from string[]
  onClose: () => void;
  onSuccess: () => void;
}

export function UnassignRoleModal({
  userId,
  roles,
  onClose,
  onSuccess,
}: UnassignRoleModalProps) {
  const [roleId, setRoleId] = useState<number>(roles[0]?.id || 0);
  const [unassignRole, { isLoading }] = useUnassignRoleMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await unassignRole({ userId, roleId }).unwrap();
      const removedRole = roles.find((r) => r.id === roleId)?.name;
      toast.success(`✅ ${removedRole} removed successfully!`);
      onSuccess();
    } catch (err: any) {
      toast.error(err?.data?.message || "❌ Failed to unassign role");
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
            <h2 className="text-xl font-bold mb-4 text-center">
              Unassign Role
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <select
                value={roleId}
                onChange={(e) => setRoleId(+e.target.value)}
                className="w-full border rounded p-2"
                required
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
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
                  disabled={isLoading}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:bg-gray-400"
                >
                  {isLoading ? "Removing..." : "Remove"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
