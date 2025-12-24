"use client";

import { PayrollDTO, useGetPayslipQuery, usePayPayrollMutation } from "@/store";
import { useParams, useSearchParams } from "next/navigation";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { PayslipPDF } from "../components";

export default function PayslipPage() {
  const params = useParams();
  const search = useSearchParams();

  const employeeId = Number(params.id);
  const month = search.get("month")!;

  const { data } = useGetPayslipQuery({ employeeId, month });
  const [payPayroll] = usePayPayrollMutation();

  const pdfRef = useRef<HTMLDivElement>(null);

  const printPayslip = useReactToPrint({
    content: () => pdfRef.current,
  });

  if (!data) return null;

  const payroll: PayrollDTO = data;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded">
      <h1 className="text-xl font-bold mb-4">Payslip</h1>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <p>Gross Salary: ${payroll.grossSalary}</p>
        <p>Tax: ${payroll.tax}</p>
        <p>NSSF: ${payroll.nssf}</p>
        <p className="font-semibold">Net Salary: ${payroll.netSalary}</p>
        <p>Status: {payroll.status}</p>
        <p>Created: {new Date(payroll.createdAt).toLocaleString()}</p>
      </div>

      <h2 className="mt-6 font-semibold">Payroll Items</h2>
      <ul className="mt-2 space-y-2">
        {payroll.items.map((item) => (
          <li key={item.id} className="flex justify-between border-b pb-1">
            <span>{item.name}</span>
            <span
              className={
                item.type === "DEDUCTION" ? "text-red-600" : "text-green-600"
              }
            >
              {item.type === "DEDUCTION" ? "-" : "+"}${item.amount}
            </span>
          </li>
        ))}
      </ul>
      <button onClick={printPayslip} className="btn-primary mt-4">
        Download Payslip (PDF)
      </button>

      <div className="hidden">
        <PayslipPDF ref={pdfRef} payroll={payroll} />
      </div>

      {payroll.status !== "PAID" && (
        <button
          onClick={() => payPayroll(payroll.id)}
          className="btn-primary mt-6"
        >
          Pay Salary
        </button>
      )}
    </div>
  );
}
