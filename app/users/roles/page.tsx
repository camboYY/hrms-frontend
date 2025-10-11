"use client";
import {
  Role,
  useAssignPermissionsBatchMutation,
  useCreateRoleMutation,
  useDeleteRoleMutation,
  useGetPermissionsQuery,
  useGetRolesQuery,
} from "@/store";
import { motion } from "framer-motion";
import { useState } from "react";

export default function RolesPage() {
  const { data: roles, isLoading } = useGetRolesQuery();
  const { data: permissions } = useGetPermissionsQuery();
  const [createRole] = useCreateRoleMutation();
  const [assignPermissionsBatch] = useAssignPermissionsBatchMutation();
  const [deleteRole] = useDeleteRoleMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Role | null>(null);
  const [roleName, setRoleName] = useState("");
  const [selectedPerms, setSelectedPerms] = useState<number[]>([]);
  const [confirmDelete, setConfirmDelete] = useState<Role | null>(null);

  const handleDelete = async () => {
    if (confirmDelete) {
      await deleteRole(confirmDelete.id).unwrap();
      setConfirmDelete(null);
    }
  };
  const openModal = (role?: Role) => {
    if (role) {
      setEditing(role);
      setRoleName(role.name);
      setSelectedPerms(role.permissions.map((p) => p.id));
    } else {
      setEditing(null);
      setRoleName("");
      setSelectedPerms([]);
    }
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    let role: Role;
    if (editing) {
      // reuse existing role, only update permissions
      role = editing;
      await assignPermissionsBatch({
        roleId: role.id,
        permissionIds: selectedPerms,
      }).unwrap();
    } else {
      // create new role first
      role = await createRole({ name: roleName }).unwrap();
      await assignPermissionsBatch({
        roleId: role.id,
        permissionIds: selectedPerms,
      }).unwrap();
    }
    setIsModalOpen(false);
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Roles</h1>
      <button
        onClick={() => openModal()}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        New Role
      </button>

      <ul className="mt-6 space-y-3">
        {roles?.map((role) => (
          <li key={role.id} className="p-4 border rounded flex justify-between">
            <div>
              <p className="font-semibold">{role.name}</p>
              <p className="text-sm text-gray-600">
                {role.permissions.map((p) => p.name).join(", ")}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => openModal(role)}
                className="px-3 py-1 bg-yellow-500 text-white rounded"
              >
                Edit
              </button>
              <button
                onClick={() => setConfirmDelete(role)}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {confirmDelete && (
        <motion.div
          className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white p-6 rounded shadow-lg w-96"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
          >
            <h2 className="text-lg font-bold mb-4">Delete Role</h2>
            <p>
              Are you sure you want to delete role{" "}
              <span className="font-semibold">{confirmDelete.name}</span>?
            </p>
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 bg-gray-400 text-white rounded cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded cursor-pointer"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {isModalOpen && (
        <motion.div
          className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white p-6 rounded shadow-lg w-96"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
          >
            <h2 className="text-lg font-bold mb-4">
              {editing ? "Edit Role" : "New Role"}
            </h2>

            <input
              type="text"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              placeholder="Role name"
              className="w-full border p-2 mb-4 rounded"
              disabled={!!editing} // prevent renaming in edit mode
            />

            <div className="mb-4">
              <p className="font-semibold">Permissions</p>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {permissions?.map((perm) => (
                  <label key={perm.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedPerms.includes(perm.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedPerms([...selectedPerms, perm.id]);
                        } else {
                          setSelectedPerms(
                            selectedPerms.filter((id) => id !== perm.id)
                          );
                        }
                      }}
                    />
                    {perm.name}
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Save
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
