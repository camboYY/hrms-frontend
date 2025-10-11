"use client";

import {
  useGetPendingRequestsForManagerQuery,
  useGetRecentLeaveRequestsQuery,
  useIsLoggedIn,
} from "@/store";
import { useAuthUserId, useHavingPendingApprovals } from "@/store/helpers";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  DepartmentCount,
  LeaveCount,
  PendingApprovals,
  TotalEmployees,
} from "./components";

export default function DashboardPage() {
  const navigation = useRouter();
  const isLoggedIn = useIsLoggedIn();
  const authUserId = useAuthUserId(); // employeeId and userAuthId are the same
  const pendingManagerId = useHavingPendingApprovals();

  const { data: recentLeaves, isLoading } = useGetRecentLeaveRequestsQuery(
    authUserId ?? 0
  );
  const {
    data: pendingLeaves,
    isLoading: isLoading2,
    error,
  } = useGetPendingRequestsForManagerQuery(pendingManagerId ?? 0);

  useEffect(() => {
    if (!isLoggedIn) {
      navigation.push("/login");
    }
  }, [isLoggedIn, navigation]);

  if (!isLoggedIn) {
    return null;
  }

  const statusColors: Record<string, string> = {
    APPOVED: "bg-green-100 text-green-700",
    PENDING: "bg-yellow-100 text-yellow-700",
    REJECTED: "bg-red-100 text-red-700",
    CANCELLED: "bg-gray-100 text-gray-700",
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <TotalEmployees />
        <DepartmentCount />
        <LeaveCount />
        {pendingManagerId ? (
          <PendingApprovals
            data={pendingLeaves}
            isLoading={isLoading2}
            error={error}
          />
        ) : (
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-sm text-gray-500">Pending Approvals</h2>
            <p className="text-2xl font-bold">0</p>
          </div>
        )}
      </div>

      {/* Table Section */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Leave Requests</h2>
        <table className="w-full text-sm text-left">
          <thead className="border-b">
            <tr>
              <th className="py-2">Employee</th>
              <th className="py-2">Type</th>
              <th className="py-2">Status</th>
              <th className="py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {
              // If isLoading is true, show a loading message
              isLoading ? (
                <tr>
                  <td colSpan={4} className="py-2 text-center">
                    Loading...
                  </td>
                </tr>
              ) : (
                recentLeaves?.map((leave) => (
                  <tr key={leave.id} className="border-b">
                    <td className="py-2">{leave.employeeId}</td>
                    <td className="py-2">{leave.leaveType}</td>
                    <td className="py-2 text-green-600">
                      <span
                        className={`px-2 py-1 rounded-full ${
                          statusColors[leave.status]
                        }`}
                      >
                        {leave.status}
                      </span>
                    </td>
                    <td className="py-2">
                      {leave.startDate + " to " + leave.endDate}
                    </td>
                  </tr>
                ))
              )
            }
            <tr className="border-b">
              <td className="py-2">John Doe</td>
              <td className="py-2">Annual Leave</td>
              <td className="py-2 text-green-600">Approved</td>
              <td className="py-2">2025-08-01</td>
            </tr>
            <tr className="border-b">
              <td className="py-2">Jane Smith</td>
              <td className="py-2">Sick Leave</td>
              <td className="py-2 text-yellow-600">Pending</td>
              <td className="py-2">2025-08-02</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
