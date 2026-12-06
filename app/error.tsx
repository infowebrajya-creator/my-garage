'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[MyGarage Error Boundary]', error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white p-6 rounded-xl border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-4 text-center">
        <div className="w-10 h-10 rounded-lg bg-red-50 text-[#dc2626] flex items-center justify-center mx-auto">
          <AlertTriangle className="w-5 h-5" strokeWidth={1.5} />
        </div>
        <div className="space-y-1">
          <h2 className="text-base font-medium text-[#171717]">Something went wrong</h2>
          <p className="text-xs text-[#737373]">
            An unexpected error occurred while rendering this view. Your saved fleet data is unaffected.
          </p>
        </div>
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            onClick={reset}
            className="h-9 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
            Try again
          </button>
          <Link
            href="/dashboard"
            className="h-9 px-4 bg-[#f4f4f5] hover:bg-neutral-200/70 text-[#171717] text-xs font-medium rounded-lg border border-black/[0.08] transition-colors inline-flex items-center"
          >
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
