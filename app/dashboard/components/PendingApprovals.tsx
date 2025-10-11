import { LeaveResponse } from "@/store";
import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useRouter } from "next/navigation";

export function PendingApprovals({
  data,
  isLoading,
  error,
}: {
  error: FetchBaseQueryError | SerializedError | undefined;
  isLoading: boolean;
  data: LeaveResponse[] | undefined;
}) {
  const navigation = useRouter();
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error fetching pending leave count</p>;

  return (
    <div
      onClick={() => navigation.push("/dashboard/pending-approval")}
      className="bg-white cursor-pointer :hover:bg-gray-100 p-6 rounded-xl shadow"
    >
      <h2 className="text-sm text-gray-500">Pending Approvals</h2>
      <p className="text-2xl font-bold">{data?.length}</p>
    </div>
  );
}
