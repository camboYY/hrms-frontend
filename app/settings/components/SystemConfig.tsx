// app/settings/components/SystemConfig.tsx
"use client";

import {
  useGetSystemConfigQuery,
  useUpdateSystemConfigMutation,
} from "@/store";

export default function SystemConfig() {
  const { data: config, isLoading } = useGetSystemConfigQuery();
  const [updateSystemConfig] = useUpdateSystemConfigMutation();

  if (isLoading) return <p>Loading system configuration...</p>;

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-4">
      <h2 className="text-xl font-semibold">🏢 System Configuration</h2>

      {/* Working Hours */}
      <div>
        <label className="block font-medium">Working Hours</label>
        <div className="flex space-x-2 mt-2">
          <input
            type="time"
            value={config.workingHours.start}
            onChange={(e) =>
              updateSystemConfig({
                workingHours: { ...config.workingHours, start: e.target.value },
              })
            }
            className="border p-2 rounded w-1/2"
          />
          <input
            type="time"
            value={config.workingHours.end}
            onChange={(e) =>
              updateSystemConfig({
                workingHours: { ...config.workingHours, end: e.target.value },
              })
            }
            className="border p-2 rounded w-1/2"
          />
        </div>
      </div>

      {/* Leave Policy */}
      <div>
        <label className="block font-medium">Annual Leave Days</label>
        <input
          type="number"
          value={config.leavePolicy.annual}
          onChange={(e) =>
            updateSystemConfig({
              leavePolicy: {
                ...config.leavePolicy,
                annual: Number(e.target.value),
              },
            })
          }
          className="border p-2 rounded w-full"
        />
      </div>

      <div>
        <label className="block font-medium">Sick Leave Days</label>
        <input
          type="number"
          value={config.leavePolicy.sick}
          onChange={(e) =>
            updateSystemConfig({
              leavePolicy: {
                ...config.leavePolicy,
                sick: Number(e.target.value),
              },
            })
          }
          className="border p-2 rounded w-full"
        />
      </div>

      {/* Public Holidays */}
      <div>
        <label className="block font-medium">Public Holidays</label>
        <ul className="space-y-2 mt-2">
          {config.publicHolidays.map((holiday: string, idx: number) => (
            <li
              key={idx}
              className="flex justify-between items-center border p-2 rounded"
            >
              <span>{holiday}</span>
              <button
                onClick={() =>
                  updateSystemConfig({
                    publicHolidays: config.publicHolidays.filter(
                      (_: string, i: number) => i !== idx
                    ),
                  })
                }
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        <button
          onClick={() =>
            updateSystemConfig({
              publicHolidays: [...config.publicHolidays, "2025-01-01"],
            })
          }
          className="mt-2 bg-green-600 text-white px-4 py-2 rounded"
        >
          ➕ Add Holiday
        </button>
      </div>
    </div>
  );
}
