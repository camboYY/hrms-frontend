"use client";

import {
  RootState,
  setLanguage,
  toggleDarkMode,
  toggleNotifications,
} from "@/store";
import { useDispatch, useSelector } from "react-redux";

export function PersonalSettings() {
  const dispatch = useDispatch();
  const { darkMode, language, notifications } = useSelector(
    (state: RootState) => state.settings
  );

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center">
        <span className="font-medium">Dark Mode</span>
        <button
          onClick={() => dispatch(toggleDarkMode())}
          className={`px-4 py-2 rounded-lg ${
            darkMode ? "bg-green-600 text-white" : "bg-gray-200"
          }`}
        >
          {darkMode ? "Enabled" : "Disabled"}
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center">
        <span className="font-medium">Notifications</span>
        <button
          onClick={() => dispatch(toggleNotifications())}
          className={`px-4 py-2 rounded-lg ${
            notifications ? "bg-green-600 text-white" : "bg-gray-200"
          }`}
        >
          {notifications ? "On" : "Off"}
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <label className="block font-medium mb-2">Language</label>
        <select
          value={language}
          onChange={(e) => dispatch(setLanguage(e.target.value))}
          className="border border-gray-300 p-2 rounded-lg w-full"
        >
          <option value="en">English</option>
          <option value="km">Khmer</option>
          <option value="fr">French</option>
        </select>
      </div>
    </div>
  );
}
