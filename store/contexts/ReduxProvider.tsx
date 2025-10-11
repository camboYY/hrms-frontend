"use client"; // required for using React hooks inside App Router

import { useAuthRefresh } from "@/app/hooks";
import { Provider } from "react-redux";
import store from "../index";

function AuthRefresher() {
  useAuthRefresh(); // ✅ runs inside Provider context
  return null;
}

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      {children}
      <AuthRefresher />
    </Provider>
  );
}
