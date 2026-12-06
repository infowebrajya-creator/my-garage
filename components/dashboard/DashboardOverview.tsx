'use client';

import React from 'react';
import Link from 'next/link';
import { useGarage } from '@/context/GarageContext';
import { StatCard } from '@/components/ui/StatCard';
import { formatCurrency, getDaysRemaining } from '@/lib/utils';
import {
  Car,
  Users,
  FileText,
  Wrench,
  AlertTriangle,
  Clock,
  Plus,
  ArrowUpRight,
  TrendingUp,
  Activity,
  UserPlus,
  Receipt,
  FileCheck,
  Shield,
  Calendar
} from 'lucide-react';

import { MobileDashboardView } from './MobileDashboardView';
import { FleetHealthBar } from './FleetHealthBar';
import { LicensePlate } from '@/components/ui/LicensePlate';

export function DashboardOverview() {
  const {
    vehicles,
    documents,
    services,
    expenses,
    reminders,
    drivers,
    settings,
    openModal,
  } = useGarage();

  const totalVehicles = vehicles.length;
  const activeVehicles = vehicles.length;
  const inactiveVehicles = 0;

  const totalDrivers = drivers ? drivers.length : 0;
  const unassignedDrivers = drivers ? drivers.filter((d) => d.status === 'Unassigned').length : 0;

  const docsDue = documents.filter((d) => {
    const days = getDaysRemaining(d.expiryDate);
    return days <= 30;
  }).length;
  
  const docsOverdue = documents.filter((d) => {
    const days = getDaysRemaining(d.expiryDate);
    return days < 0;
  }).length;

  const maintenanceDue = services.length;
  const maintenanceOverdue = 0;

  const totalExpenseSum = expenses.reduce((acc, e) => acc + e.amount, 0);

  // Compute monthly expenses from live expense records
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parsedExpenses = expenses
    .map((e) => ({ ...e, parsedDate: new Date(e.date) }))
    .filter((e) => !Number.isNaN(e.parsedDate.getTime()));
  const currentYear = new Date().getFullYear();
  const hasCurrentYearExpenses = parsedExpenses.some((e) => e.parsedDate.getFullYear() === currentYear);
  const targetYear = hasCurrentYearExpenses
    ? currentYear
    : parsedExpenses.reduce((max, e) => Math.max(max, e.parsedDate.getFullYear()), currentYear);

  const monthlyTotals = monthNames.map((month, idx) => {
    const amount = parsedExpenses
      .filter((e) => e.parsedDate.getFullYear() === targetYear && e.parsedDate.getMonth() === idx)
      .reduce((sum, e) => sum + e.amount, 0);
    return { month, idx, amount };
  });
  const maxMonthlyExpense = Math.max(...monthlyTotals.map((m) => m.amount), 0);
  const latestActiveMonthIdx =
    hasCurrentYearExpenses
      ? new Date().getMonth()
      : monthlyTotals.reduce((last, m) => (m.amount > 0 ? m.idx : last), 0);

  // Compute recent activities from live services, expenses, documents, and drivers
  const recentActivities = [
    ...services.map((s) => {
      const veh = vehicles.find((v) => v.id === s.vehicleId);
      return {
        id: `srv-${s.id}`,
        kind: 'service' as const,
        title: `Maintenance — ${s.serviceType}`,
        detail: `${veh ? veh.registrationNumber : 'Vehicle'} · ${s.garageName}`,
        date: s.createdAt || s.serviceDate,
      };
    }),
    ...expenses.map((e) => {
      const veh = vehicles.find((v) => v.id === e.vehicleId);
      return {
        id: `exp-${e.id}`,
        kind: 'expense' as const,
        title: `Expense — ${e.category}`,
        detail: `${veh ? veh.registrationNumber : 'Fleet'} · ${formatCurrency(e.amount, settings.currency)}`,
        date: e.createdAt || e.date,
      };
    }),
    ...documents.map((d) => {
      const veh = vehicles.find((v) => v.id === d.vehicleId);
      return {
        id: `doc-${d.id}`,
        kind: 'document' as const,
        title: `Document — ${d.type}`,
        detail: `${veh ? veh.registrationNumber : 'Fleet'} · ${d.documentNumber}`,
        date: d.createdAt || d.issueDate,
      };
    }),
    ...(drivers || []).map((drv) => ({
      id: `drv-${drv.id}`,
      kind: 'driver' as const,
      title: `Driver — ${drv.name}`,
      detail: `${drv.licenseNumber} · ${drv.status}`,
      date: drv.createdAt,
    })),
  ]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  return (
    <>
      {/* Mobile Dashboard View */}
      <MobileDashboardView />

      {/* Desktop Dashboard View */}
      <div className="hidden md:block space-y-6">
        {/* Top Banner Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="flex items-center gap-3.5">
            <img
              src="/images/webrajya_logo_badge.png"
              alt="WebRajya My Garage Logo"
              className="w-11 h-11 object-contain shrink-0"
            />
            <div>
              <h2 className="text-xl font-medium text-[#171717]">Fleet overview</h2>
              <p className="text-xs text-[#737373] mt-0.5">
                Operational summary for <span className="text-[#525252] font-medium">{settings.name}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="h-9 px-3 bg-[#f4f4f5] rounded-lg text-xs font-mono text-[#525252] border border-black/[0.08] flex items-center gap-2 tabular-nums">
              <Calendar className="w-3.5 h-3.5 text-[#737373]" strokeWidth={1.5} />
              <span>01 Oct 2026 - 31 Oct 2026</span>
            </div>
            <button
              onClick={() => openModal('vehicle')}
              className="h-9 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-medium rounded-lg transition-colors flex items-center gap-2 cursor-pointer active:scale-[0.98]"
            >
              <Plus className="w-4 h-4 text-white" strokeWidth={1.5} />
              Add vehicle
            </button>
          </div>
        </div>

        {/* Bespoke Fleet Health Summary Bar */}
        <FleetHealthBar
          total={totalVehicles}
          active={activeVehicles}
          maintenance={0}
          due={docsDue}
        />

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Vehicles */}
        <div className="bg-white p-5 rounded-xl border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-medium text-[#737373]">Total vehicles</span>
            <div className="text-[28px] leading-none font-medium text-[#171717] tabular-nums pt-1">{totalVehicles}</div>
            <div className="text-xs text-[#525252] flex items-center gap-1.5 pt-1 tabular-nums">
              <span className="text-[#16a34a] font-medium">{activeVehicles} active</span>
              <span className="text-[#737373]">&bull;</span>
              <span className="text-[#737373]">{inactiveVehicles} inactive</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-lg bg-[#f4f4f5] text-[#525252] flex items-center justify-center">
            <Car className="w-4 h-4" strokeWidth={1.5} />
          </div>
        </div>

        {/* Active Drivers */}
        <div className="bg-white p-5 rounded-xl border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-medium text-[#737373]">Active drivers</span>
            <div className="text-[28px] leading-none font-medium text-[#171717] tabular-nums pt-1">{totalDrivers}</div>
            <div className="text-xs text-[#525252] flex items-center gap-1.5 pt-1 tabular-nums">
              <span className="text-amber-700 font-medium">{unassignedDrivers} unassigned</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-lg bg-[#f4f4f5] text-[#525252] flex items-center justify-center">
            <Users className="w-4 h-4" strokeWidth={1.5} />
          </div>
        </div>

        {/* Documents Due */}
        <div className="bg-white p-5 rounded-xl border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-medium text-[#737373]">Documents due</span>
            <div className="text-[28px] leading-none font-medium text-[#171717] tabular-nums pt-1">{docsDue}</div>
            <div className="text-xs text-[#dc2626] flex items-center gap-1.5 pt-1 tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626]" />
              <span>{docsOverdue} overdue</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-lg bg-[#f4f4f5] text-[#525252] flex items-center justify-center">
            <FileText className="w-4 h-4" strokeWidth={1.5} />
          </div>
        </div>

        {/* Maintenance Due */}
        <div className="bg-white p-5 rounded-xl border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-medium text-[#737373]">Maintenance due</span>
            <div className="text-[28px] leading-none font-medium text-[#171717] tabular-nums pt-1">{maintenanceDue}</div>
            <div className="text-xs text-[#525252] flex items-center gap-1.5 pt-1 tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]" />
              <span>{maintenanceOverdue} overdue</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-lg bg-[#f4f4f5] text-[#525252] flex items-center justify-center">
            <Wrench className="w-4 h-4" strokeWidth={1.5} />
          </div>
        </div>
      </div>

      {/* Middle Row: Vehicle Status Donut & Upcoming Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vehicle Status Widget */}
        <div className="bg-white p-5 rounded-xl border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-[#171717] text-sm">Vehicle status</h3>
            <span className="text-xs font-mono text-[#737373] tabular-nums">Total: {totalVehicles}</span>
          </div>

          <div className="flex items-center justify-center py-3 relative">
            {/* Custom Donut Visual */}
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-[#f4f4f5]"
                  strokeWidth="4"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                {totalVehicles > 0 && (
                  <path
                    className="text-[#16a34a]"
                    strokeDasharray="100, 100"
                    strokeWidth="4"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                )}
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-medium text-[#171717] tabular-nums">{totalVehicles}</span>
                <span className="text-xs text-[#737373]">Total</span>
              </div>
            </div>
          </div>

          {/* Breakdown Legend */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a]" />
                <span className="text-[#525252]">Active</span>
              </div>
              <div className="text-[#171717] font-medium tabular-nums">{activeVehicles} <span className="text-[#737373] font-normal">({totalVehicles > 0 ? 100 : 0}%)</span></div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="text-[#525252]">Under maintenance</span>
              </div>
              <div className="text-[#171717] font-medium tabular-nums">0 <span className="text-[#737373] font-normal">(0%)</span></div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-400" />
                <span className="text-[#525252]">Inactive</span>
              </div>
              <div className="text-[#171717] font-medium tabular-nums">0 <span className="text-[#737373] font-normal">(0%)</span></div>
            </div>
          </div>
        </div>

        {/* Upcoming Reminders Widget */}
        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-4">
          <div className="flex items-center justify-between border-b border-black/[0.08] pb-3">
            <div>
              <h3 className="font-medium text-[#171717] text-sm">Upcoming reminders</h3>
              <p className="text-xs text-[#737373]">Critical document &amp; service deadlines</p>
            </div>
            <Link href="/reminders" className="text-xs font-medium text-[#2563EB] hover:underline">
              View all
            </Link>
          </div>

          <div className="max-h-[288px] overflow-y-auto pr-1 space-y-2.5">
            {documents.length === 0 && reminders.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#737373] space-y-1">
                <Shield className="w-6 h-6 text-[#16a34a] mx-auto" strokeWidth={1.5} />
                <p className="font-medium text-[#171717] text-sm">No pending reminders</p>
                <p className="text-xs text-[#737373]">All fleet documents and maintenance schedules are up to date</p>
              </div>
            ) : (
              documents.map((doc) => {
                const veh = vehicles.find((v) => v.id === doc.vehicleId);
                const days = getDaysRemaining(doc.expiryDate);
                const isExpired = days < 0;

                return (
                  <div
                    key={doc.id}
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      isExpired
                        ? 'bg-red-50/60 border-red-200/80'
                        : days <= 30
                        ? 'bg-amber-50/60 border-amber-200/80'
                        : 'bg-[#fafafa] border-black/[0.08]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isExpired
                            ? 'bg-red-100/80 text-[#dc2626]'
                            : days <= 30
                            ? 'bg-amber-100/80 text-amber-700'
                            : 'bg-[#f4f4f5] text-[#525252]'
                        }`}
                      >
                        <Shield className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h4 className="text-xs font-medium text-[#171717]">{doc.type} expires</h4>
                        <div className="flex items-center gap-2 mt-1">
                          {veh && <LicensePlate number={veh.registrationNumber} size="sm" />}
                          <span className="text-xs text-[#525252]">&bull; {veh ? veh.name : doc.type}</span>
                        </div>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-md text-xs font-medium tabular-nums ${
                        isExpired ? 'bg-[#dc2626] text-white' : 'bg-amber-100 text-amber-800 border border-amber-200/80'
                      }`}
                    >
                      {isExpired ? 'Expired' : `${days} days`}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Monthly Expenses Chart & Recent Activities Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Expenses Chart Container */}
        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-4">
          <div className="flex items-center justify-between border-b border-black/[0.08] pb-3">
            <div>
              <h3 className="font-medium text-[#171717] text-sm">Monthly expenses</h3>
              <p className="text-xs text-[#737373] tabular-nums">Total YTD: <span className="font-medium text-[#171717]">{formatCurrency(totalExpenseSum, settings.currency)}</span></p>
            </div>
            <Link href="/expenses" className="text-xs font-medium text-[#2563EB] hover:underline">
              View report
            </Link>
          </div>

          {/* Bar Chart Visual */}
          <div className="h-56 flex items-end justify-between gap-2 pt-8 px-2 border-b border-black/[0.06]">
            {monthlyTotals.map((bar) => {
              const heightPct =
                maxMonthlyExpense > 0 && bar.amount > 0
                  ? `${Math.max(8, Math.round((bar.amount / maxMonthlyExpense) * 100))}%`
                  : '0%';
              const isCurrent = bar.idx === latestActiveMonthIdx;

              return (
                <div
                  key={bar.month}
                  className="flex-1 flex flex-col items-center gap-2 group"
                  title={`${bar.month} ${targetYear}: ${formatCurrency(bar.amount, settings.currency)}`}
                >
                  <div className="w-full h-44 relative flex items-end justify-center">
                    {bar.amount > 0 ? (
                      <div
                        style={{ height: heightPct }}
                        className={`w-full rounded-t-md transition-colors ${
                          isCurrent
                            ? 'bg-[#2563EB] group-hover:bg-[#1D4ED8]'
                            : 'bg-neutral-200 group-hover:bg-neutral-300'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-0.5 bg-neutral-100 rounded" />
                    )}
                  </div>
                  <span className={`text-xs font-mono ${isCurrent ? 'text-[#171717] font-medium' : 'text-[#737373]'}`}>
                    {bar.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activities Widget */}
        <div className="bg-white p-5 rounded-xl border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-4">
          <div className="flex items-center justify-between border-b border-black/[0.08] pb-3">
            <h3 className="font-medium text-[#171717] text-sm">Recent activities</h3>
            <Link href="/services" className="text-xs font-medium text-[#2563EB] hover:underline">
              View all
            </Link>
          </div>

          {recentActivities.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#737373]">
              No recorded activities yet
            </div>
          ) : (
            <div className="space-y-4">
              {recentActivities.map((act) => {
                const Icon =
                  act.kind === 'service'
                    ? Wrench
                    : act.kind === 'expense'
                    ? Receipt
                    : act.kind === 'document'
                    ? FileText
                    : UserPlus;
                const formattedDate = Number.isNaN(new Date(act.date).getTime())
                  ? act.date
                  : new Date(act.date).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    });

                return (
                  <div key={act.id} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#f4f4f5] text-[#525252] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-xs font-medium text-[#171717] truncate">{act.title}</h5>
                      <p className="text-xs text-[#525252] truncate tabular-nums">{act.detail}</p>
                      <span className="text-[11px] text-[#737373] mt-0.5 block tabular-nums">{formattedDate}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  </>
);
}
