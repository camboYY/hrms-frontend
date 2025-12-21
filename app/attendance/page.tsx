"use client";

import React, { useState } from "react";
import { AttendanceList, CheckInForm, CheckOutForm } from "./components";

const AttendancePage: React.FC = () => {
  const today = new Date().toISOString().split("T")[0];

  const [dateRange, setDateRange] = useState({
    from: today,
    to: today,
  });

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">My Attendance</h1>

      {/* Actions */}
      <div className="flex flex-wrap gap-4 mb-6">
        <CheckInForm />
        <CheckOutForm />
      </div>

      {/* Date Range Filter */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="font-semibold mb-3">Filter by Date</h2>

        <div className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">From</label>
            <input
              type="date"
              value={dateRange.from}
              onChange={(e) =>
                setDateRange((prev) => ({ ...prev, from: e.target.value }))
              }
              className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">To</label>
            <input
              type="date"
              value={dateRange.to}
              onChange={(e) =>
                setDateRange((prev) => ({ ...prev, to: e.target.value }))
              }
              className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Attendance List */}
      <AttendanceList from={dateRange.from} to={dateRange.to} />
    </div>
  );
};

export default AttendancePage;
