"use client";

import {
  useAddRoleMutation,
  useGetRolesQuery,
  useRemoveRoleMutation,
} from "@/store";
import { useState } from "react";

export default function RoleManagement() {
  const { data: roles = [], isLoading } = useGetRolesQuery();
  const [addRole] = useAddRoleMutation();
  const [removeRole] = useRemoveRoleMutation();
  const [newRole, setNewRole] = useState("");

  if (isLoading) return <p>Loading roles...</p>;

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">👥 Role Management</h2>

      <div className="space-y-2">
        {roles.map((role) => (
          <div
            key={role.id}
            className="flex justify-between border p-2 rounded"
          >
            <span>{role.name}</span>
            <button
              onClick={() => removeRole(role.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 flex space-x-2">
        <input
          type="text"
          placeholder="New Role"
          value={newRole}
          onChange={(e) => setNewRole(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button
          onClick={async () => {
            if (newRole.trim()) {
              await addRole({ name: newRole });
              setNewRole("");
            }
          }}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          ➕ Add
        </button>
      </div>
    </div>
  );
}
