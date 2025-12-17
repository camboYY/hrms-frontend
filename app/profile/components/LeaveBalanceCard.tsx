"use client";

import { useGetLeaveBalanceQuery } from "@/store";

interface Props {
  employeeId: number;
  leaveTypeId: number;
}

export function LeaveBalanceCard({ employeeId, leaveTypeId }: Props) {
  const { data, isLoading, isError } = useGetLeaveBalanceQuery({
    employeeId,
    leaveTypeId,
  });

  if (isLoading) return <Skeleton />;

  if (isError || !data)
    return <p className="text-red-500">Unable to load leave balance</p>;

  const percent =
    data.allocatedDays > 0 ? (data.usedDays / data.allocatedDays) * 100 : 0;

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-4">
      <h3 className="text-lg font-semibold">
        {data.employeeName || "Leave Balance"}
      </h3>

      <div className="grid grid-cols-3 gap-4 text-center">
        <Stat label="Allocated" value={data.allocatedDays} />
        <Stat label="Used" value={data.usedDays} />
        <Stat label="Remaining" value={data.remainingDays} />
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className="bg-blue-600 h-3 rounded-full"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="bg-white rounded-2xl shadow p-6 animate-pulse space-y-4">
      <div className="h-4 bg-gray-300 w-1/3 rounded" />
      <div className="grid grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-8 bg-gray-200 rounded" />
        ))}
      </div>
    </div>
  );
}
