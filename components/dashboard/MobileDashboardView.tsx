'use client';

import React from 'react';
import Link from 'next/link';
import { useGarage } from '@/context/GarageContext';
import { formatCurrency, getDaysRemaining, getExpiryStatus } from '@/lib/utils';
import {
  Car,
  Users,
  FileText,
  Wrench,
  Plus,
  AlertTriangle,
  Receipt,
  Bell,
  ChevronRight,
  ShieldAlert,
  Building2,
  FileSpreadsheet,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

export function MobileDashboardView() {
  const { vehicles, documents, expenses, reminders, openModal, settings } = useGarage();

  const totalVehicles = vehicles.length;
  const activeVehicles = vehicles.length;

  const expiringDocs = documents.filter((d) => {
    const days = getDaysRemaining(d.expiryDate);
    return days <= 30;
  });

  const docsDueCount = expiringDocs.length;
  const totalExpenseSum = expenses.reduce((acc, e) => acc + e.amount, 0);

  const activeReminders = reminders.filter((r) => !r.completed);

  const quickActions = [
    { title: 'Challans', icon: AlertCircle, color: 'text-rose-600 bg-rose-50 border-rose-100', href: '/challans' },
    { title: 'Documents', icon: FileText, color: 'text-emerald-600 bg-emerald-50 border-emerald-100', href: '/documents' },
    { title: 'Services', icon: Wrench, color: 'text-blue-600 bg-blue-50 border-blue-100', href: '/services' },
    { title: 'Expenses', icon: Receipt, color: 'text-amber-600 bg-amber-50 border-amber-100', href: '/expenses' },
    { title: 'Drivers', icon: Users, color: 'text-indigo-600 bg-indigo-50 border-indigo-100', href: '/drivers' },
    { title: 'Reminders', icon: Bell, color: 'text-sky-600 bg-sky-50 border-sky-100', href: '/reminders' },
    { title: 'Vendors', icon: Building2, color: 'text-purple-600 bg-purple-50 border-purple-100', href: '/service-providers' },
    { title: 'Reports', icon: FileSpreadsheet, color: 'text-teal-600 bg-teal-50 border-teal-100', href: '/reports' },
  ];

  return (
    <div className="md:hidden space-y-6">
      {/* Mobile Top Summary Card */}
      <div className="bg-[#141415] text-[#ededed] p-5 rounded-xl border border-white/[0.08]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/images/webrajya_logo_badge.png"
              alt="WebRajya My Garage Logo"
              className="w-10 h-10 object-contain shrink-0"
            />
            <div>
              <span className="text-xs text-[#a1a1a6]">
                WebRajya My Garage
              </span>
              <h2 className="text-base font-medium text-[#ededed] mt-0.5">
                {settings.name}
              </h2>
            </div>
          </div>

          <button
            onClick={() => openModal('vehicle')}
            className="h-9 px-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium rounded-lg flex items-center gap-1.5 active:scale-[0.98] transition-colors"
          >
            <Plus className="w-4 h-4" strokeWidth={1.5} />
            <span>Add</span>
          </button>
        </div>

        {/* Quick Summary Row */}
        <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#a1a1a6] tabular-nums">
          <div className="flex items-center gap-1.5">
            <Car className="w-4 h-4 text-[#a1a1a6]" strokeWidth={1.5} />
            <span>{totalVehicles} vehicles</span>
          </div>
          <span>&bull;</span>
          <div className="flex items-center gap-1.5 text-red-400">
            <AlertTriangle className="w-4 h-4 text-red-400" strokeWidth={1.5} />
            <span>{docsDueCount} expiries due</span>
          </div>
        </div>
      </div>

      {/* Quick Action Grid (2x4) */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-xs font-medium text-[#525252]">Quick actions</h3>
          <span className="text-xs font-mono text-[#737373] tabular-nums">8 modules</span>
        </div>

        <div className="grid grid-cols-4 gap-2.5">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <Link
                key={act.title}
                href={act.href}
                className="flex flex-col items-center text-center group"
              >
                <div
                  className="w-12 h-12 rounded-xl bg-white border border-black/[0.08] text-[#525252] flex items-center justify-center group-active:scale-[0.98] transition-transform"
                >
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="text-xs font-medium text-[#171717] mt-1.5 leading-tight">
                  {act.title}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* KPI Cards Stack for Mobile */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-xl border border-black/[0.08] space-y-1">
          <span className="text-xs text-[#737373]">Total fleet</span>
          <div className="text-2xl font-medium text-[#171717] tabular-nums">{totalVehicles}</div>
          <div className="text-xs text-[#16a34a] tabular-nums">{activeVehicles} active</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-black/[0.08] space-y-1">
          <span className="text-xs text-[#737373]">Total spent</span>
          <div className="text-xl font-medium text-[#171717] truncate tabular-nums">
            {formatCurrency(totalExpenseSum, settings.currency)}
          </div>
          <div className="text-xs text-[#525252]">YTD expense</div>
        </div>
      </div>

      {/* Critical Reminders / Urgent Alerts Card List */}
      <div className="bg-white p-4 rounded-xl border border-black/[0.08] space-y-3">
        <div className="flex items-center justify-between border-b border-black/[0.08] pb-2.5">
          <h3 className="text-xs font-medium text-[#171717]">Urgent alerts</h3>
          <Link href="/reminders" className="text-xs font-medium text-[#2563EB] flex items-center gap-0.5">
            <span>View all</span>
            <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        {expiringDocs.length === 0 && activeReminders.length === 0 ? (
          <div className="py-4 text-center text-xs text-[#737373] space-y-1">
            <CheckCircle2 className="w-6 h-6 text-[#16a34a] mx-auto" strokeWidth={1.5} />
            <p className="font-medium text-[#171717]">All systems compliant</p>
            <p className="text-xs text-[#737373]">No overdue documents or pending reminders</p>
          </div>
        ) : (
          <div className="max-h-[288px] overflow-y-auto pr-1 space-y-2.5">
            {expiringDocs.map((doc) => {
              const veh = vehicles.find((v) => v.id === doc.vehicleId);
              const days = getDaysRemaining(doc.expiryDate);
              const isExpired = days < 0;

              return (
                <div
                  key={doc.id}
                  className={`p-3 rounded-lg flex items-center justify-between border ${
                    isExpired ? 'bg-red-50/60 border-red-200/80' : 'bg-amber-50/60 border-amber-200/80'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isExpired ? 'bg-red-100/80 text-[#dc2626]' : 'bg-amber-100/80 text-amber-700'
                      }`}
                    >
                      <ShieldAlert className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="text-xs font-medium text-[#171717]">{doc.type} renewal</h4>
                      <p className="text-xs text-[#525252] font-mono tabular-nums">
                        {veh ? veh.registrationNumber : 'Fleet'} &bull; {veh ? veh.name : doc.type}
                      </p>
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
            })}
          </div>
        )}
      </div>
    </div>
  );
}
