// ============================================================================
// src/components/ui/states/ErrorState.jsx
// ============================================================================
import React from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ErrorState = ({
  title = "Gagal memuat data",
  message = "Silakan coba lagi.",
  onRetry,
}) => {
  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border bg-white p-8 text-center shadow-sm">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600 ring-1 ring-rose-200">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h4 className="font-display text-lg">{title}</h4>
      <p className="mt-1 text-sm text-muted-foreground">{message}</p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <Button onClick={onRetry} className="min-w-32">
          Muat Ulang
        </Button>
        <Button variant="outline" onClick={() => window?.location?.reload?.()}>
          Refresh
        </Button>
      </div>
    </div>
  );
};
