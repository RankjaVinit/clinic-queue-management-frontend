"use client";

import { useEffect } from "react";
import { store } from "./store";
import { Provider, useSelector } from "react-redux";
import { setApiToken } from "@/utils/axios";
import type { RootState } from "./store";

function TokenSync() {
  const token = useSelector((state: RootState) => state.user.token);
  useEffect(() => {
    setApiToken(token);
  }, [token]);
  return null;
}

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <TokenSync />
      {children}
    </Provider>
  );
}
