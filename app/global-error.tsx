'use client';

import React, { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[MyGarage Global Error]', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-[#fafafa] text-[#171717] p-6 font-sans">
        <div className="max-w-md w-full bg-white p-6 rounded-xl border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-4 text-center">
          <h2 className="text-base font-medium text-[#171717]">Application error</h2>
          <p className="text-xs text-[#737373]">
            WebRajya My Garage encountered a critical error. Reload the page to recover.
          </p>
          <button
            onClick={reset}
            className="h-9 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
          >
            Reload application
          </button>
        </div>
      </body>
    </html>
  );
}
