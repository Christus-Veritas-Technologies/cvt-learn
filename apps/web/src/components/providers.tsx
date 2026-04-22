"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@cvt-learn/ui/components/sonner";
import * as React from "react";

import { queryClient } from "@/lib/queryClient";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [client] = React.useState(() => queryClient);

  return (
    <QueryClientProvider client={client}>
      {children}
      <Toaster richColors theme="dark" />
    </QueryClientProvider>
  );
}
