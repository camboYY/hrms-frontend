"use client";

import { EmployeeDTO } from "@/app/types";
import { useSearchEmployeesQuery } from "@/store";
import { useState } from "react";
import { Controller } from "react-hook-form";

interface ManagerSelectProps {
  control: any; // react-hook-form control
}

export function ManagerSelect({ control }: ManagerSelectProps) {
  const [search, setSearch] = useState("");
  const { data: results } = useSearchEmployeesQuery(search, { skip: !search });

  return (
    <Controller
      control={control}
      name="managerId"
      render={({ field }) => (
        <div className="space-y-1">
          <input
            type="text"
            placeholder="Search Manager..."
            className="border border-gray-300 rounded-md p-2 w-full text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            {...field}
            value={field.value ?? ""} // ensure controlled
            onChange={(e) =>
              field.onChange(
                e.target.value ? Number(e.target.value) : undefined
              )
            }
            className="border border-gray-300 rounded-md p-2 w-full text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select Manager</option>
            {results?.map((emp: EmployeeDTO) => (
              <option key={emp.id} value={emp.id}>
                {emp.firstName} {emp.lastName} ({emp.positionName})
              </option>
            ))}
          </select>
        </div>
      )}
    />
  );
}
