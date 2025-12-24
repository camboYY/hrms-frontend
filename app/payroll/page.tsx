"use client";

import { useGetPayrollsByMonthQuery } from "@/store";
import { useState } from "react";
import { PayrollTable } from "./components";

export default function PayrollListPage() {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [page, setPage] = useState(0);

  const { data, isLoading } = useGetPayrollsByMonthQuery({
    month: month + "-01",
    page,
    size: 10,
  });

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Payroll List</h1>

        <input
          type="month"
          value={month}
          onChange={(e) => {
            setMonth(e.target.value);
            setPage(0);
          }}
          className="input w-40"
        />
      </div>

      <PayrollTable payrolls={data?.content || []} loading={isLoading} />

      {data && (
        <div className="flex justify-between mt-4 text-sm">
          <button
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            className="btn-primary disabled:opacity-50"
          >
            Previous
          </button>

          <span>
            Page {data.number + 1} of {data.totalPages}
          </span>

          <button
            disabled={page + 1 >= data.totalPages}
            onClick={() => setPage(page + 1)}
            className="btn-primary disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
