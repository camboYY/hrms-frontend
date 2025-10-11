"use client";

import {
  useCreatePositionMutation,
  useListDepartmentsQuery,
  useListPositionsQuery,
} from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

// ✅ Schema
const positionSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  departmentId: z.coerce.number().min(1, "Department ID is required"),
});

type PositionForm = z.infer<typeof positionSchema>;

export default function PositionsPage() {
  const { data: deptData, isLoading: deptLoading } = useListDepartmentsQuery({
    page: 0,
    size: 50, // adjust as needed
  });

  const { data: positions, isLoading } = useListPositionsQuery();
  const [createPosition] = useCreatePositionMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PositionForm>({
    resolver: zodResolver(positionSchema),
  });

  const onSubmit = async (formData: PositionForm) => {
    await createPosition(formData).unwrap();
    reset();
  };

  const inputClass =
    "border border-gray-300 rounded-md p-2 w-full text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-bold">Positions</h1>

      {/* Create Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-4 border-0 rounded space-y-3 max-w-md"
      >
        <div>
          <input
            {...register("title")}
            placeholder="Title"
            className={inputClass}
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title.message}</p>
          )}
        </div>
        <div>
          <input
            {...register("description")}
            placeholder="Description"
            className={inputClass}
          />
        </div>
        <div>
          <select
            {...register("departmentId", { valueAsNumber: true })}
            className={inputClass}
            defaultValue=""
          >
            <option value="" disabled>
              {deptLoading ? "Loading departments..." : "Select Department"}
            </option>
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
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Create Position
        </button>
      </form>

      {/* List */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        {isLoading ? (
          <p className="p-4">Loading...</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Title</th>
                <th className="px-4 py-2 text-left">Description</th>
                <th className="px-4 py-2 text-left">Department</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {positions?.map((pos) => (
                <tr key={pos.id}>
                  <td className="px-4 py-2">{pos.id}</td>
                  <td className="px-4 py-2">{pos.title}</td>
                  <td className="px-4 py-2">{pos.description}</td>
                  <td className="px-4 py-2">{pos.departmentName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
