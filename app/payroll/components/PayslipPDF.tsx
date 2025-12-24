import { PayrollDTO } from "@/store";
import { forwardRef } from "react";

export const PayslipPDF = forwardRef<HTMLDivElement, { payroll: PayrollDTO }>(
  ({ payroll }, ref) => {
    return (
      <div ref={ref} className="p-8 text-sm text-black bg-white">
        <h1 className="text-center text-xl font-bold">PAYSLIP</h1>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <p>
            <b>Employee ID:</b> {payroll.employeeId}
          </p>
          <p>
            <b>Month:</b> {payroll.payrollMonth}
          </p>
          <p>
            <b>Status:</b> {payroll.status}
          </p>
          <p>
            <b>Created:</b> {new Date(payroll.createdAt).toLocaleDateString()}
          </p>
        </div>

        <table className="w-full mt-6 border">
          <tbody>
            <tr>
              <td className="border p-2">Gross Salary</td>
              <td className="border p-2 text-right">${payroll.grossSalary}</td>
            </tr>
            <tr>
              <td className="border p-2">Tax</td>
              <td className="border p-2 text-right">-${payroll.tax}</td>
            </tr>
            <tr>
              <td className="border p-2">NSSF</td>
              <td className="border p-2 text-right">-${payroll.nssf}</td>
            </tr>
            <tr className="font-semibold">
              <td className="border p-2">Net Salary</td>
              <td className="border p-2 text-right">${payroll.netSalary}</td>
            </tr>
          </tbody>
        </table>

        <h2 className="mt-6 font-semibold">Items</h2>
        <table className="w-full mt-2 border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">Name</th>
              <th className="border p-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {payroll.items.map((item) => (
              <tr key={item.id}>
                <td className="border p-2">{item.name}</td>
                <td className="border p-2 text-right">
                  {item.type === "DEDUCTION" ? "-" : "+"}${item.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-10 text-center text-xs">
          This is a system-generated payslip.
        </p>
      </div>
    );
  }
);
PayslipPDF.displayName = "PayslipPDF";
