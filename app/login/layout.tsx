import { ReduxProvider } from "@/store";
import React from "react";

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <ReduxProvider>{children}</ReduxProvider>
    </div>
  );
}
