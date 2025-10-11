import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Role {
  id: number;
  name: string;
}

interface PayrollConfig {
  payCycle: string; // e.g., monthly, weekly
  taxRate: number; // %
  bonusEnabled: boolean;
}

interface SettingsState {
  // Personal
  darkMode: boolean;
  language: string;
  notifications: boolean;

  // Admin
  roles: Role[];
  permissions: string[];
  payroll: PayrollConfig;
}

const initialState: SettingsState = {
  darkMode: false,
  language: "en",
  notifications: true,

  roles: [
    { id: 1, name: "Admin" },
    { id: 2, name: "Manager" },
    { id: 3, name: "Employee" },
  ],
  permissions: ["view_users", "edit_users", "manage_payroll"],
  payroll: {
    payCycle: "monthly",
    taxRate: 10,
    bonusEnabled: true,
  },
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    // Personal
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    setLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload;
    },
    toggleNotifications: (state) => {
      state.notifications = !state.notifications;
    },

    // Admin - Roles
    addRole: (state, action: PayloadAction<string>) => {
      const newId = state.roles.length + 1;
      state.roles.push({ id: newId, name: action.payload });
    },
    removeRole: (state, action: PayloadAction<number>) => {
      state.roles = state.roles.filter((r) => r.id !== action.payload);
    },

    // Admin - Permissions
    addPermission: (state, action: PayloadAction<string>) => {
      if (!state.permissions.includes(action.payload)) {
        state.permissions.push(action.payload);
      }
    },
    removePermission: (state, action: PayloadAction<string>) => {
      state.permissions = state.permissions.filter((p) => p !== action.payload);
    },

    // Admin - Payroll
    updatePayroll: (state, action: PayloadAction<Partial<PayrollConfig>>) => {
      state.payroll = { ...state.payroll, ...action.payload };
    },
  },
});

export const {
  toggleDarkMode,
  setLanguage,
  toggleNotifications,
  addRole,
  removeRole,
  addPermission,
  removePermission,
  updatePayroll,
} = settingsSlice.actions;

export default settingsSlice.reducer;
