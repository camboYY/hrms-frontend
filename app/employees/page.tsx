"use client";

import { EmployeeDTO } from "@/app/types";
import {
  useCreateEmployeeMutation,
  useDeleteEmployeeMutation,
  useListDepartmentsQuery,
  useListEmployeesQuery,
  useListPositionsQuery,
  useSearchUsersQuery,
  useUpdateEmployeeMutation,
} from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ManagerSelect } from "./components";

// ✅ Zod Schema for Validation
const employeeSchema = z.object({
  employeeCode: z.string().min(1, "Employee Code is required"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  gender: z.string().min(1, "Gender is required"),
  dob: z.string().min(1, "Date of birth is required"),
  maritalStatus: z.string().optional(),
  hireDate: z.string().min(1, "Hire date is required"),
  jobTitle: z.string().min(1, "Job title is required"),
  departmentId: z.number().min(1, "Department is required"),
  positionId: z.number().min(1, "Position is required"),
  managerId: z.number().optional(),
  userId: z.number().optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "TERMINATED"]).default("ACTIVE"),
});

type EmployeeFormData = z.infer<typeof employeeSchema>;

export default function EmployeesPage() {
  const [page, setPage] = useState(0);
  const size = 10;

  const { data, isLoading } = useListEmployeesQuery({ page, size });
  const [createEmployee] = useCreateEmployeeMutation();
  const [updateEmployee] = useUpdateEmployeeMutation();
  const [deleteEmployee] = useDeleteEmployeeMutation();
  const [editingId, setEditingId] = useState<number | null>(null);

  // ✅ Fetch dropdown data
  const { data: deptData } = useListDepartmentsQuery({ page: 0, size: 100 });
  const { data: positions } = useListPositionsQuery();
  const { data: users } = useSearchUsersQuery(""); // fetch all users or based on search later

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
    control,
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
    defaultValues: { status: "ACTIVE" },
  });

  const employees = data?.content || [];

  const onSubmit = async (formData: EmployeeFormData) => {
    if (editingId) {
      await updateEmployee({ id: editingId, data: formData }).unwrap();
      setEditingId(null);
    } else {
      await createEmployee(formData).unwrap();
    }
    reset();
  };

  const handleEdit = (emp: EmployeeDTO) => {
    setEditingId(emp.id!);
    Object.keys(emp).forEach((key) => {
      setValue(key as keyof EmployeeFormData, emp[key]);
    });
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this employee?")) {
      await deleteEmployee(id).unwrap();
    }
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-white rounded shadow">
      <h1 className="text-xl font-bold mb-4">Employee Profiles</h1>

      {/* ✅ Employee Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-2 mb-6 border-0 p-4 rounded w-full"
      >
        <div className="flex justify-around">
          <div className="p-4 w-md space-y-2">
            <input
              placeholder="Employee Code"
              {...register("employeeCode")}
              className="border p-2 rounded-md w-full"
            />
            {errors.employeeCode && (
              <p className="text-red-500 text-sm">
                {errors.employeeCode.message}
              </p>
            )}

            <input
              placeholder="First Name"
              {...register("firstName")}
              className="border p-2 rounded-md w-full"
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm">{errors.firstName.message}</p>
            )}

            <input
              placeholder="Last Name"
              {...register("lastName")}
              className="border p-2 rounded-md w-full"
            />

            <select
              {...register("gender")}
              className="border p-2 rounded-md w-full"
            >
              <option value="">Select Gender</option>
              <option value="Male">MALE</option>
              <option value="Female">FEMALE</option>
            </select>

            <input
              type="date"
              {...register("dob")}
              className="border p-2 rounded-md w-full"
            />

            <select
              {...register("maritalStatus")}
              className="border p-2 rounded-md w-full"
            >
              <option value="">Select Marital Status</option>
              <option value="Single">SINGLE</option>
              <option value="Married">MARRIED</option>
              <option value="Divorced">DIVORCED</option>
              <option value="Widowed">WIDOWED</option>
              <option value="Separated">SEPARATED</option>
            </select>
          </div>

          <div className="p-4 w-md space-y-2">
            <input
              type="date"
              {...register("hireDate")}
              className="border p-2 rounded-md w-full"
            />

            <input
              placeholder="Job Title"
              {...register("jobTitle")}
              className="border p-2 rounded-md w-full"
            />

            {/* ✅ Department Dropdown */}
            <select
              {...register("departmentId", { valueAsNumber: true })}
              className="border p-2 rounded-md w-full"
            >
              <option value="">Select Department</option>
              {deptData?.content?.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
            {errors.departmentId && (
              <p className="text-red-500 text-sm">
                {errors.departmentId.message}
              </p>
            )}

            {/* ✅ Position Dropdown */}
            <select
              {...register("positionId", { valueAsNumber: true })}
              className="border p-2 rounded-md w-full"
            >
              <option value="">Select Position</option>
              {positions?.map((pos) => (
                <option key={pos.id} value={pos.id}>
                  {pos.title} ({pos.departmentName})
                </option>
              ))}
            </select>
            {errors.positionId && (
              <p className="text-red-500 text-sm">
                {errors.positionId.message}
              </p>
            )}

            <ManagerSelect control={control} />

            {/* ✅ User Dropdown */}
            <select
              {...register("userId", { valueAsNumber: true })}
              className="border p-2 rounded-md w-full"
            >
              <option value="">Select User</option>
              {users?.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.username}
                </option>
              ))}
            </select>

            <select
              {...register("status")}
              className="border p-2 rounded-md w-full"
            >
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
              <option value="TERMINATED">TERMINATED</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editingId ? "Update" : "Create"} Employee Profile
        </button>
      </form>

      {/* ✅ Employee Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="bg-gray-100">
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">
                ID
              </th>
              <th className="px-6 py-3">User ID</th>
              <th className="px-6 py-3">Employee Code</th>
              <th className="px-6 py-3">First Name</th>
              <th className="px-6 py-3">Last Name</th>
              <th className="px-6 py-3">Gender</th>
              <th className="px-6 py-3">DOB</th>
              <th className="px-6 py-3">Marital Status</th>
              <th className="px-6 py-3">Hire Date</th>
              <th className="px-6 py-3">Job Title</th>
              <th className="px-6 py-3">Department</th>
              <th className="px-6 py-3">Position</th>
              <th className="px-6 py-3">Manager</th>
              <th className="px-6 py-3">Status</th>
              <th />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td className="px-6 py-4">{emp.id}</td>
                <td className="px-6 py-4">{emp.userId}</td>
                <td className="px-6 py-4">{emp.employeeCode}</td>
                <td className="px-6 py-4">{emp.firstName}</td>
                <td className="px-6 py-4">{emp.lastName}</td>
                <td className="px-6 py-4">{emp.gender}</td>
                <td className="px-6 py-4">{emp.dob}</td>
                <td className="px-6 py-4">{emp.maritalStatus}</td>
                <td className="px-6 py-4">{emp.hireDate}</td>
                <td className="px-6 py-4">{emp.jobTitle}</td>
                <td className="px-6 py-4">{emp.departmentName}</td>
                <td className="px-6 py-4">{emp.positionName}</td>
                <td className="px-6 py-4">{emp.managerName}</td>
                <td className="px-6 py-4">{emp.status}</td>
                <td className="px-6 py-4">
                  <button
                    className="text-blue-500 mr-2"
                    onClick={() => handleEdit(emp)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-red-500"
                    onClick={() => handleDelete(emp.id!)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✅ Pagination */}
      <div className="flex justify-between items-center mt-4">
        <button
          disabled={page === 0}
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span>
          Page {data?.page + 1} of {data?.totalPages}
        </span>
        <button
          disabled={data?.last}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
