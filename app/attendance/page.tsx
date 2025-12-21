"use client";
import React, { useState } from "react";
import { AttendanceList, CheckInForm, CheckOutForm } from "./components";

const AttendancePage: React.FC = () => {
  const [dateRange] = useState({ from: "2025-12-01", to: "2025-12-31" });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Attendance</h1>
      <div className="mb-6">
        <CheckInForm />
        <CheckOutForm />
      </div>
      <div>
        <AttendanceList from={dateRange.from} to={dateRange.to} />
      </div>
    </div>
  );
};

export default AttendancePage;
