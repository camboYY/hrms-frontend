"use client";

import { useState } from "react";
import { PayrollRecord } from "../types";

export default function PayrollPage() {
  const [payrolls] = useState<PayrollRecord[]>([
    {
      id: 1,
      employeeName: "Alice Johnson",
      month: "July 2025",
      baseSalary: 2000,
      deductions: 200,
      netPay: 1800,
    },
    {
      id: 2,
      employeeName: "Bob Smith",
      month: "July 2025",
      baseSalary: 2500,
      deductions: 150,
      netPay: 2350,
    },
    {
      id: 3,
      employeeName: "Charlie Brown",
      month: "July 2025",
      baseSalary: 2200,
      deductions: 100,
      netPay: 2100,
    },
  ]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Payroll</h2>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full ">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-semibold border">
                Employee
              </th>
              <th className="px-4 py-2 text-left text-sm font-semibold border">
                Month
              </th>
              <th className="px-4 py-2 text-right text-sm font-semibold border">
                Base Salary
              </th>
              <th className="px-4 py-2 text-right text-sm font-semibold border">
                Deductions
              </th>
              <th className="px-4 py-2 text-right text-sm font-semibold border">
                Net Pay
              </th>
              <th className="px-4 py-2 text-center text-sm font-semibold border">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {payrolls.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{p.employeeName}</td>
                <td className="px-4 py-2 border">{p.month}</td>
                <td className="px-4 py-2 border text-right">
                  ${p.baseSalary.toFixed(2)}
                </td>
                <td className="px-4 py-2 border text-right">
                  -${p.deductions.toFixed(2)}
                </td>
                <td className="px-4 py-2 border text-right font-medium text-green-700">
                  ${p.netPay.toFixed(2)}
                </td>
                <td className="px-4 py-2 border text-center space-x-2">
                  <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700">
                    View
                  </button>
                  <button className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700">
                    Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
