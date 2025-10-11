// app/settings/components/AdminSettings.tsx
"use client";

import { useState } from "react";
import PayrollConfig from "./PayrollConfig";
import Permissions from "./Permissions";
import RoleManagement from "./RoleManagement";
import SystemConfig from "./SystemConfig";

export function AdminSettings() {
  const [tab, setTab] = useState("roles");

  return (
    <div>
      {/* Sub Tabs */}
      <div className="flex border-b mb-6 space-x-4">
        {["roles", "permissions", "payroll", "system"].map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            className={`px-4 py-2 font-medium capitalize ${
              tab === item
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Nested Content */}
      {tab === "roles" && <RoleManagement />}
      {tab === "permissions" && <Permissions />}
      {tab === "payroll" && <PayrollConfig />}
      {tab === "system" && <SystemConfig />}
    </div>
  );
}
