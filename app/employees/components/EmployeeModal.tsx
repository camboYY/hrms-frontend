"use client";
import { EmployeeForm } from "@/app/types";
import {
  useCreateEmployeeMutation,
  useGetEmployeeQuery,
  useSearchEmployeesQuery,
  useUpdateEmployeeMutation,
} from "@/store";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

interface EmployeeModalProps {
  type: "create" | "update" | "detail";
  id?: number;
  onClose: () => void;
  onSuccess: () => void;
}

export function EmployeeModal({
  type,
  id,
  onClose,
  onSuccess,
}: EmployeeModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<EmployeeForm>();
  const [search, setSearch] = useState("");

  const [createEmployee] = useCreateEmployeeMutation();
  const [updateEmployee] = useUpdateEmployeeMutation();
  const { data: employee, isLoading } = useGetEmployeeQuery(id!, {
    skip: type === "create",
  });

  const [searchName, setSearchName] = useState("");
  const { data: searchManagers } = useSearchEmployeesQuery(search, {
    skip: search.length < 2, // optional: only search when 2+ characters
  });
  const [selectedManager, setSelectedManager] = useState<number | null>(null);

  // Trigger search
  const handleSearch = () => {
    if (searchName.trim()) {
      setSearch(searchName);
    }
  };

  // preload data when editing or viewing
  useEffect(() => {
    if (employee && (type === "update" || type === "detail")) {
      reset({
        employeeCode: employee.employeeCode,
        fullName: employee.fullName,
        department: employee.department,
        position: employee.position,
        joinDate: employee.joinDate,
        salary: employee.salary,
        email: employee.email,
        phone: employee.phone,
        username: employee.username,
        managerId: employee.managerId,
      });
    }
  }, [employee, type, reset]);

  const onSubmit = async (form: EmployeeForm) => {
    try {
      const newForm = form.managerId
        ? { ...form, managerId: form?.managerId }
        : form;

      if (type === "create") {
        await createEmployee({
          ...newForm,
        }).unwrap();
        toast.success("✅ Employee created successfully");
      } else if (type === "update" && id) {
        await updateEmployee({
          id,
          body: { ...newForm },
        }).unwrap();
        toast.success("✅ Employee updated successfully");
      }

      onSuccess(); // ✅ this will close modal + refresh table
    } catch (err: any) {
      toast.error(err?.data?.message || "❌ Failed to save employee");
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0  bg-white/20 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: -20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: -20 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl"
        >
          <h2 className="text-xl font-bold mb-4 text-center">
            {type === "create"
              ? "Create Employee"
              : type === "update"
              ? "Update Employee"
              : "Employee Details"}
          </h2>

          {isLoading && type !== "create" ? (
            <p>Loading employee...</p>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid grid-cols-2 gap-4"
            >
              {/* Manager Search */}
              {type !== "detail" && (
                <div className="col-span-2 border rounded p-3">
                  <label className="block mb-2 font-semibold">
                    Assign Manager
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={searchName}
                      onChange={(e) => setSearchName(e.target.value)}
                      placeholder="Search manager by name"
                      className="flex-1 border p-2 rounded"
                    />
                    <button
                      type="button"
                      onClick={handleSearch}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Search
                    </button>
                  </div>

                  {/* Results */}
                  {managers && managers.length > 0 && (
                    <ul className="mt-2 border rounded divide-y">
                      {managers.map((m) => (
                        <li
                          key={m.id}
                          onClick={() =>
                            setSelectedManager(m?.user?.authUserId)
                          }
                          className={`p-2 cursor-pointer ${
                            selectedManager === m.id
                              ? "bg-blue-100"
                              : "hover:bg-gray-100"
                          }`}
                        >
                          <span className="font-medium">{m.fullName}</span> –{" "}
                          <span className="text-sm text-gray-600">
                            {m.position}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Selected Manager */}
                  {
                    selectedManager && (
                      <>
                        <p className="mt-2 text-sm text-green-600">
                          ✅ Selected manager ID: {selectedManager}
                        </p>
                        <input
                          type="number"
                          {...register("managerId")}
                          value={selectedManager}
                          className="hidden"
                        />
                      </>
                    )
                    /* Current Manager */
                  }
                  {employee?.manager && (
                    <div className="mt-2 text-sm text-red-600">
                      {`Your ${
                        selectedManager ? "previous" : "current"
                      } manager`}
                      :{" "}
                      <span className="font-bold">
                        {`${employee?.manager?.firstName}  ${employee?.manager?.lastName}`}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {type === "create" && (
                <input
                  type="text"
                  placeholder="Username"
                  {...register("username")}
                  className="border p-2 rounded col-span-1"
                  required
                />
              )}

              <input
                type="text"
                placeholder="Employee Code"
                {...register("employeeCode")}
                className="border p-2 rounded col-span-1"
                disabled={type === "detail"}
                required
              />
              <input
                type="text"
                placeholder="Full Name"
                {...register("fullName")}
                className="border p-2 rounded col-span-1"
                disabled={type === "detail"}
                required
              />
              <input
                type="text"
                placeholder="Department"
                {...register("department")}
                className="border p-2 rounded col-span-1"
                disabled={type === "detail"}
              />
              <input
                type="text"
                placeholder="Position"
                {...register("position")}
                className="border p-2 rounded col-span-1"
                disabled={type === "detail"}
              />
              <input
                type="date"
                {...register("joinDate")}
                className="border p-2 rounded col-span-1"
                disabled={type === "detail"}
              />
              <input
                type="number"
                step="0.01"
                placeholder="Salary"
                {...register("salary")}
                className="border p-2 rounded col-span-1"
                disabled={type === "detail"}
              />
              <input
                type="email"
                placeholder="Email"
                {...register("email")}
                className="border p-2 rounded col-span-1"
                disabled={type === "detail"}
                required
              />
              <input
                type="text"
                placeholder="Phone"
                {...register("phone")}
                className="border p-2 rounded col-span-1"
                disabled={type === "detail"}
              />
              {type === "detail" && (
                <>
                  <input
                    type="text"
                    placeholder="Salary"
                    {...register("salary")}
                    className="border p-2 rounded col-span-1"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Joined Date"
                    {...register("joinDate")}
                    className="border p-2 rounded col-span-1"
                    required
                  />
                </>
              )}

              {/* Footer */}
              <div className="col-span-2 flex justify-end mt-4 space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border rounded"
                >
                  Close
                </button>
                {type !== "detail" && (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
                  >
                    {isSubmitting
                      ? type === "create"
                        ? "Creating..."
                        : "Updating..."
                      : type === "create"
                      ? "Create"
                      : "Update"}
                  </button>
                )}
              </div>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
