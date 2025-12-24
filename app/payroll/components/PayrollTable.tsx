import { PayrollDTO, PayrollItemDTO } from "@/store";
import Link from "next/link";
import React, { useState } from "react";

interface PayrollTableProps {
  payrolls: PayrollDTO[];
  loading: boolean;
}

export function PayrollTable({ payrolls, loading }: PayrollTableProps) {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  const toggleRow = (id: number) => {
    const newSet = new Set(expandedRows);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setExpandedRows(newSet);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <table className="w-full border text-sm">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2 border">Employee ID</th>
          <th className="p-2 border">Payroll Month</th>
          <th className="p-2 border">Gross</th>
          <th className="p-2 border">Tax</th>
          <th className="p-2 border">NSSF</th>
          <th className="p-2 border">Net</th>
          <th className="p-2 border">Status</th>
          <th className="p-2 border">Action</th>
        </tr>
      </thead>
      <tbody>
        {payrolls.map((p) => (
          <React.Fragment key={p.id}>
            <tr
              className="hover:bg-gray-50 cursor-pointer"
              onClick={() => toggleRow(p.id)}
            >
              <td className="p-2 border">{p.employeeId}</td>
              <td className="p-2 border">{p.payrollMonth}</td>
              <td className="p-2 border">${p.grossSalary.toFixed(2)}</td>
              <td className="p-2 border">${p.tax.toFixed(2)}</td>
              <td className="p-2 border">${p.nssf.toFixed(2)}</td>
              <td className="p-2 border font-semibold">
                ${p.netSalary.toFixed(2)}
              </td>
              <td className="p-2 border">
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    p.status === "PAID"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {p.status}
                </span>
              </td>
              <td className="p-2 border">
                <Link
                  href={`/payroll/${p.employeeId}?month=${p.payrollMonth}`}
                  className="text-blue-600 underline"
                >
                  View Payslip
                </Link>
              </td>
            </tr>

            {/* Nested table for payroll items */}
            {expandedRows.has(p.id) && p.items.length > 0 && (
              <tr className="bg-gray-50">
                <td colSpan={8} className="p-2 border">
                  <table className="w-full border text-xs">
                    <thead className="bg-gray-200">
                      <tr>
                        <th className="p-1 border">Type</th>
                        <th className="p-1 border">Name</th>
                        <th className="p-1 border">Amount</th>
                        <th className="p-1 border">Created At</th>
                      </tr>
                    </thead>
                    <tbody>
                      {p.items.map((item: PayrollItemDTO) => (
                        <tr key={item.id}>
                          <td className="p-1 border">{item.type}</td>
                          <td className="p-1 border">{item.name}</td>
                          <td className="p-1 border">
                            ${item.amount.toFixed(2)}
                          </td>
                          <td className="p-1 border">{item.createdAt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </td>
              </tr>
            )}
          </React.Fragment>
        ))}
      </tbody>
    </table>
  );
}
