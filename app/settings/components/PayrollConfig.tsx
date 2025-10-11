"use client";

import { RootState, updatePayroll } from "@/store";
import { useDispatch, useSelector } from "react-redux";

export default function PayrollConfig() {
  const dispatch = useDispatch();
  const payroll = useSelector((state: RootState) => state.settings.payroll);

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-4">
      <h2 className="text-xl font-semibold">💰 Payroll Configuration</h2>

      <div>
        <label className="block font-medium">Pay Cycle</label>
        <select
          value={payroll.payCycle}
          onChange={(e) =>
            dispatch(updatePayroll({ payCycle: e.target.value }))
          }
          className="border p-2 rounded w-full"
        >
          <option value="weekly">Weekly</option>
          <option value="biweekly">Bi-Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      <div>
        <label className="block font-medium">Tax Rate (%)</label>
        <input
          type="number"
          value={payroll.taxRate}
          onChange={(e) =>
            dispatch(updatePayroll({ taxRate: Number(e.target.value) }))
          }
          className="border p-2 rounded w-full"
        />
      </div>

      <div className="flex justify-between items-center">
        <span className="font-medium">Enable Bonuses</span>
        <button
          onClick={() =>
            dispatch(updatePayroll({ bonusEnabled: !payroll.bonusEnabled }))
          }
          className={`px-4 py-2 rounded-lg ${
            payroll.bonusEnabled ? "bg-green-600 text-white" : "bg-gray-200"
          }`}
        >
          {payroll.bonusEnabled ? "Enabled" : "Disabled"}
        </button>
      </div>
    </div>
  );
}
