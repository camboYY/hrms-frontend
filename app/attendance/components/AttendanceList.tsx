import { AttendanceResponse, useGetMyAttendanceQuery } from "@/store";
import { formatDateTimeUS } from "@/store/utils/formater";
import React from "react";

interface Props {
  from: string;
  to: string;
}

export const AttendanceList: React.FC<Props> = ({ from, to }) => {
  const { data, error, isLoading } = useGetMyAttendanceQuery({ from, to });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading attendance.</p>;

  return (
    <table className="w-full border-collapse border">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2">Date</th>
          <th className="border p-2">Check In</th>
          <th className="border p-2">Check Out</th>
          <th className="border p-2">Status</th>
          <th className="border p-2">Note</th>
          <th className="border p-2">Location</th>
        </tr>
      </thead>
      <tbody>
        {data!.map((att: AttendanceResponse) => (
          <tr key={att.id}>
            <td className="border p-2">{att.date}</td>
            <td className="border p-2">{formatDateTimeUS(att.checkInTime)}</td>
            <td className="border p-2">{formatDateTimeUS(att.checkOutTime)}</td>
            <td className="border p-2">{att.status}</td>
            <td className="border p-2">{att.note}</td>
            <td className="border p-2">{att.location}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
