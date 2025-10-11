"use client";

import { RootState, addPermission, removePermission } from "@/store";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Permissions() {
  const dispatch = useDispatch();
  const permissions = useSelector(
    (state: RootState) => state.settings.permissions
  );
  const [newPerm, setNewPerm] = useState("");

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">🔑 Permissions</h2>

      <ul className="space-y-2">
        {permissions.map((perm, idx) => (
          <li key={idx} className="flex justify-between border p-2 rounded">
            <span>{perm}</span>
            <button
              onClick={() => dispatch(removePermission(perm))}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex space-x-2">
        <input
          type="text"
          placeholder="New Permission"
          value={newPerm}
          onChange={(e) => setNewPerm(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button
          onClick={() => {
            if (newPerm.trim()) {
              dispatch(addPermission(newPerm));
              setNewPerm("");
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
