import { useGetLeaveByEmployeeIdQuery } from "@/store";
import { useAuthUserId } from "@/store/helpers";

export const LeaveCount = () => {
  const employeeId = useAuthUserId(); // employeeId and userAuthId are the same

  const { data, error, isLoading } = useGetLeaveByEmployeeIdQuery(
    {
      employeeId,
    },
    {
      refetchOnMountOrArgChange: true,
    }
  );

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error fetching leave requested count</p>;

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-sm text-gray-500">Leave Requests</h2>
      <p className="text-2xl font-bold">{data?.length}</p>
    </div>
  );
};
