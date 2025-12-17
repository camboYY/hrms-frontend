"use client";

import { EmployeeDTO } from "@/app/types";
import { useGetEmployeeQuery } from "@/store";
import { useAuthUserId } from "@/store/helpers";
import { notFound } from "next/navigation";
import { LeaveBalanceCard } from "./components";

export default function EmployeeDetailPage() {
  const userId = useAuthUserId();
  const employeeId = Number(userId);
  console.log({ employeeId });
  const {
    data: employee,
    isLoading,
    isError,
  } = useGetEmployeeQuery(employeeId, {
    skip: isNaN(employeeId),
  });

  if (isLoading) return <EmployeeSkeleton />;

  if (isError || !employee) return notFound();

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <Header employee={employee} />

      {/* Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InfoCard title="Personal Information">
          <Info label="First Name" value={employee.firstName} />
          <Info label="Last Name" value={employee.lastName} />
          <Info label="Gender" value={employee.gender} />
          <Info label="Date of Birth" value={employee.dob} />
          <Info label="Marital Status" value={employee.maritalStatus} />
        </InfoCard>

        <InfoCard title="Employment Information">
          <Info label="Employee Code" value={employee.employeeCode} />
          <Info label="Hire Date" value={employee.hireDate} />
          <Info label="Job Title" value={employee.jobTitle} />
          <Info label="Position" value={employee.positionName} />
          <Info label="Department" value={employee.departmentName} />
          <Info label="Manager" value={employee.managerName || "N/A"} />
          <Info label="Status">
            <StatusBadge status={employee.status} />
          </Info>
        </InfoCard>
        <LeaveBalanceCard
          employeeId={employeeId}
          leaveTypeId={1} // Annual Leave
        />
        <LeaveBalanceCard
          employeeId={employeeId}
          leaveTypeId={2} // Sick Leave
        />
        <LeaveBalanceCard
          employeeId={employeeId}
          leaveTypeId={3} // Annual Leave
        />
      </div>
    </div>
  );
}

/* -------------------- Components -------------------- */

function Header({ employee }: { employee: EmployeeDTO }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-bold">
          {employee.firstName} {employee.lastName}
        </h1>
        <p className="text-gray-500">Employee Code: {employee.employeeCode}</p>
      </div>
      <StatusBadge status={employee.status} />
    </div>
  );
}

function InfoCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-lg font-semibold mb-4">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>
    </div>
  );
}

function Info({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-medium">{children || value || "-"}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const color =
    status === "ACTIVE"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700";

  return (
    <span className={`px-4 py-1 rounded-full text-sm font-semibold ${color}`}>
      {status}
    </span>
  );
}

function EmployeeSkeleton() {
  return (
    <div className="max-w-6xl mx-auto p-6 animate-pulse space-y-6">
      <div className="h-24 bg-gray-200 rounded-2xl" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-64 bg-gray-200 rounded-2xl" />
        <div className="h-64 bg-gray-200 rounded-2xl" />
      </div>
    </div>
  );
}
