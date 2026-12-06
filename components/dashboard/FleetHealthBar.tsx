'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Wrench, AlertTriangle, ArrowRight } from 'lucide-react';

interface FleetHealthBarProps {
  total: number;
  active: number;
  maintenance: number;
  due: number;
}

export function FleetHealthBar({ total, active, maintenance, due }: FleetHealthBarProps) {
  const safeTotal = total || (active + maintenance + due);
  const activePct = safeTotal > 0 ? Math.round((active / safeTotal) * 100) : 0;
  const maintPct = safeTotal > 0 ? Math.round((maintenance / safeTotal) * 100) : 0;
  const duePct = safeTotal > 0 ? Math.max(0, 100 - activePct - maintPct) : 0;

  return (
    <div className="bg-white p-5 rounded-xl border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#16a34a]" />
            <h3 className="text-sm font-medium text-[#171717]">Fleet health &amp; status</h3>
          </div>
          <p className="text-xs text-[#737373] mt-0.5 tabular-nums">
            Breakdown across {total} registered fleet vehicles
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-medium">
          <Link
            href="/reminders"
            className="h-8 px-3 bg-[#fafafa] text-[#171717] hover:bg-[#f4f4f5] rounded-lg border border-black/[0.08] transition-colors flex items-center gap-1.5 tabular-nums"
          >
            <span>{due} action items</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#737373]" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* Multi-Segment Fleet Health Bar */}
      <div className="h-2.5 w-full bg-[#f4f4f5] rounded-full flex overflow-hidden">
        <div
          style={{ width: `${activePct}%` }}
          className="bg-[#16a34a] h-full transition-[width] duration-300"
          title={`Active: ${active} vehicles (${activePct}%)`}
        />
        <div
          style={{ width: `${maintPct}%` }}
          className="bg-amber-500 h-full transition-[width] duration-300"
          title={`Maintenance: ${maintenance} vehicles (${maintPct}%)`}
        />
        <div
          style={{ width: `${duePct}%` }}
          className="bg-[#dc2626] h-full transition-[width] duration-300"
          title={`Expiries: ${due} vehicles (${duePct}%)`}
        />
      </div>

      {/* Breakdown Metrics */}
      <div className="grid grid-cols-3 gap-3 pt-1 text-xs">
        <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#fafafa] border border-black/[0.08]">
          <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" strokeWidth={1.5} />
          <div>
            <span className="text-xs text-[#737373] block">Active fleet</span>
            <span className="font-medium text-[#171717] tabular-nums">{active} <span className="text-[#737373] font-normal">({activePct}%)</span></span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#fafafa] border border-black/[0.08]">
          <Wrench className="w-4 h-4 text-amber-600 shrink-0" strokeWidth={1.5} />
          <div>
            <span className="text-xs text-[#737373] block">In repair</span>
            <span className="font-medium text-[#171717] tabular-nums">{maintenance} <span className="text-[#737373] font-normal">({maintPct}%)</span></span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#fafafa] border border-black/[0.08]">
          <AlertTriangle className="w-4 h-4 text-[#dc2626] shrink-0" strokeWidth={1.5} />
          <div>
            <span className="text-xs text-[#737373] block">Permit due</span>
            <span className="font-medium text-[#171717] tabular-nums">{due} <span className="text-[#737373] font-normal">({duePct}%)</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}
