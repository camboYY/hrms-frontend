import { useCountEmployeesQuery } from "@/store";

export function TotalEmployees() {
  const { data, isLoading, error } = useCountEmployeesQuery();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error fetching employee count</p>;

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-sm text-gray-500">Employees</h2>
      <p className="text-2xl font-bold">{data}</p>
    </div>
  );
}
