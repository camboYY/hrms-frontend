"use client";

import { useGeneratePayrollMutation } from "@/store";
import { useState } from "react";
import { toast } from "react-hot-toast";

export default function GeneratePayrollPage() {
  const [employeeId, setEmployeeId] = useState("");
  const [month, setMonth] = useState("");
  const [generatePayroll, { isLoading }] = useGeneratePayrollMutation();

  const submit = async () => {
    try {
      await generatePayroll({
        employeeId: Number(employeeId),
        payrollMonth: month,
      });
      toast.success("Payroll generated!");
    } catch (err) {
      toast.error("Failed to generate payroll: " + err);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded">
      <h1 className="text-xl font-semibold mb-4">Generate Payroll</h1>

      <input
        placeholder="Employee ID"
        className="input"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
      />

      <input
        type="month"
        className="input mt-3"
        onChange={(e) => setMonth(e.target.value + "-01")}
      />

      <button
        onClick={submit}
        disabled={isLoading}
        className="btn-primary mt-4 w-full"
      >
        Generate
      </button>
    </div>
  );
}
