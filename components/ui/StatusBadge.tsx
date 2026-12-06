import React from 'react';
import { ExpiryStatus, Priority } from '@/types';
import { CheckCircle2, AlertTriangle, AlertCircle, Clock } from 'lucide-react';

interface ExpiryBadgeProps {
  status: ExpiryStatus;
  daysRemaining?: number;
  className?: string;
}

export function DocumentStatusBadge({ status, daysRemaining, className = '' }: ExpiryBadgeProps) {
  if (status === 'expired') {
    return (
      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium bg-red-50 text-[#dc2626] border border-red-200/80 tabular-nums ${className}`}>
        <AlertCircle className="w-3.5 h-3.5 text-[#dc2626]" strokeWidth={1.5} />
        Expired {daysRemaining !== undefined && Math.abs(daysRemaining) > 0 ? `(${Math.abs(daysRemaining)}d ago)` : ''}
      </span>
    );
  }

  if (status === 'expiring_soon') {
    return (
      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200/80 tabular-nums ${className}`}>
        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" strokeWidth={1.5} />
        Expiring soon {daysRemaining !== undefined ? `(${daysRemaining}d left)` : ''}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium bg-emerald-50 text-[#16a34a] border border-emerald-200/80 tabular-nums ${className}`}>
      <CheckCircle2 className="w-3.5 h-3.5 text-[#16a34a]" strokeWidth={1.5} />
      Valid {daysRemaining !== undefined && daysRemaining < 365 ? `(${daysRemaining}d left)` : ''}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  if (priority === 'High') {
    return (
      <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-red-50 text-[#dc2626] border border-red-200/80">
        High
      </span>
    );
  }
  if (priority === 'Medium') {
    return (
      <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200/80">
        Medium
      </span>
    );
  }
  return (
    <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[#f4f4f5] text-[#525252] border border-black/[0.08]">
      Low
    </span>
  );
}

export function ReminderStatusBadge({ completed, dueDateStr }: { completed: boolean; dueDateStr: string }) {
  if (completed) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium bg-[#f4f4f5] text-[#525252] border border-black/[0.08]">
        <CheckCircle2 className="w-3.5 h-3.5 text-[#737373]" strokeWidth={1.5} />
        Completed
      </span>
    );
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDateStr);
  due.setHours(0, 0, 0, 0);
  const isOverdue = due.getTime() < today.getTime();

  if (isOverdue) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium bg-red-50 text-[#dc2626] border border-red-200/80">
        <AlertCircle className="w-3.5 h-3.5 text-[#dc2626]" strokeWidth={1.5} />
        Overdue
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-[#2563EB] border border-blue-200/80">
      <Clock className="w-3.5 h-3.5 text-[#2563EB]" strokeWidth={1.5} />
      Upcoming
    </span>
  );
}
