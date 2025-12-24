import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/auth/authSlice";
import settingsReducer from "./features/settings";
import {
  attendanceApi,
  authApi,
  departmentApi,
  employeeApi,
  leaveApi,
  leaveBalanceApi,
  leaveTypeSettingApi,
  payrollApi,
  permissionApi,
  positionApi,
  roleApi,
  userApi,
} from "./services";

const store = configureStore({
  reducer: {
    auth: authReducer,
    settings: settingsReducer,
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [employeeApi.reducerPath]: employeeApi.reducer,
    [leaveApi.reducerPath]: leaveApi.reducer,
    [leaveTypeSettingApi.reducerPath]: leaveTypeSettingApi.reducer,
    [leaveBalanceApi.reducerPath]: leaveBalanceApi.reducer,
    [permissionApi.reducerPath]: permissionApi.reducer,
    [roleApi.reducerPath]: roleApi.reducer,
    [departmentApi.reducerPath]: departmentApi.reducer,
    [positionApi.reducerPath]: positionApi.reducer,
    [attendanceApi.reducerPath]: attendanceApi.reducer,
    [payrollApi.reducerPath]: payrollApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      userApi.middleware,
      authApi.middleware,
      employeeApi.middleware,
      leaveApi.middleware,
      leaveTypeSettingApi.middleware,
      leaveBalanceApi.middleware,
      permissionApi.middleware,
      roleApi.middleware,
      departmentApi.middleware,
      positionApi.middleware,
      attendanceApi.middleware,
      payrollApi.middleware,
    ]),
});

// Infer RootState and AppDispatch types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export * from "./contexts";
export * from "./features";
export * from "./services";

export default store;
