"use client";
import { Role } from "@/app/types";
import { useGetAllUsersQuery } from "@/store";
import { useEffect, useState } from "react";
import {
  AddUserModal,
  AssignRoleModal,
  UnassignRoleModal,
} from "../components";

export default function UsersPage() {
  const [page, setPage] = useState(0);
  const size = 10; // rows per page
  const [isClient, setIsClient] = useState(false);

  const { data, isLoading, refetch } = useGetAllUsersQuery({
    page,
    size,
  });

  const [openModal, setOpenModal] = useState(false);
  const [openAssign, setOpenAssign] = useState<null | number>(null); // store userId
  const [openUnassign, setOpenUnassign] = useState<null | {
    userId: number;
    roles: { id: number; name: string }[];
  }>(null);

  useEffect(() => setIsClient(true), []);

  if (!isClient) return null;
  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Users</h1>
        <button
          onClick={() => setOpenModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          + Add User
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="min-w-full bg-white  border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 ">#</th>
              <th className="px-4 py-2 ">Username</th>
              <th className="px-4 py-2 ">E-mail</th>
              <th className="px-4 py-2 ">Status</th>
              <th className="px-4 py-2 ">Roles</th>
              <th className="px-4 py-2 ">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.content?.map((u, i) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-4 py-2">{i + 1 + page * size}</td>
                <td className="px-4 py-2">{u.username}</td>
                <td className="px-4 py-2">{u.email}</td>
                <td className="px-4 py-2">{u.status}</td>
                <td className="px-4 py-2">
                  {u.roles.map((r) => r.name).join(", ")}
                </td>
                <td className="px-4 py-2 flex gap-2">
                  <button
                    onClick={() => setOpenAssign(u.id)}
                    className="px-3 py-1 bg-green-600 text-white rounded cursor-pointer hover:bg-green-700"
                  >
                    Assign Role
                  </button>

                  {u.roles.length > 0 && (
                    <button
                      onClick={() =>
                        setOpenUnassign({
                          userId: u.id,
                          roles: u.roles.map((r: Role) => ({
                            id: r.id,
                            name: r.name,
                          })),
                        })
                      }
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 cursor-pointer"
                    >
                      Unassign Role
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center mt-4 space-x-2">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 0))}
          disabled={page === 0}
          className="px-3 py-1 bg-gray-50 rounded disabled:opacity-50"
        >
          Prev
        </button>

        {Array.from({ length: data?.totalPages || 0 }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setPage(idx)}
            className={`px-3 py-1  rounded ${
              idx === page ? "bg-blue-600 text-white" : "bg-white"
            }`}
          >
            {idx + 1}
          </button>
        ))}

        <button
          onClick={() =>
            setPage((p) => (data && p < data.totalPages - 1 ? p + 1 : p))
          }
          disabled={data?.last}
          className="px-3 py-1 bg-gray-50 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* Modal */}
      <AddUserModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={() => {
          refetch();
          setOpenModal(false);
        }}
      />
      {/* Assign Role Modal */}
      {openAssign && (
        <AssignRoleModal
          userId={openAssign}
          onClose={() => setOpenAssign(null)}
          onSuccess={() => {
            refetch(); // refresh table after role assignment
            setOpenAssign(null);
          }}
        />
      )}
      {/* Unassign Role Modal */}
      {openUnassign && (
        <UnassignRoleModal
          userId={openUnassign.userId}
          roles={openUnassign.roles}
          onClose={() => setOpenUnassign(null)}
          onSuccess={() => {
            refetch(); // refresh table after unassign
            setOpenUnassign(null);
          }}
        />
      )}
    </div>
  );
}
