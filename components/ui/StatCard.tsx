import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconBgColor?: string;
  iconTextColor?: string;
  badge?: {
    text: string;
    variant: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  };
  onClick?: () => void;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBgColor = 'bg-blue-50',
  iconTextColor = 'text-blue-600',
  badge,
  onClick,
}: StatCardProps) {
  const badgeStyles = {
    success: 'bg-emerald-50 text-[#16a34a] border-emerald-200/80',
    warning: 'bg-amber-50 text-amber-700 border-amber-200/80',
    danger: 'bg-red-50 text-[#dc2626] border-red-200/80',
    info: 'bg-blue-50 text-[#2563EB] border-blue-200/80',
    neutral: 'bg-[#f4f4f5] text-[#525252] border-black/[0.08]',
  };

  const badgeDots = {
    success: 'bg-[#16a34a]',
    warning: 'bg-amber-600',
    danger: 'bg-[#dc2626]',
    info: 'bg-[#2563EB]',
    neutral: 'bg-[#737373]',
  };

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl p-5 border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors flex flex-col justify-between relative ${
        onClick ? 'cursor-pointer hover:border-black/[0.16]' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${iconBgColor} ${iconTextColor}`}>
          <Icon className="w-4 h-4" strokeWidth={1.5} />
        </div>
        {badge && (
          <span
            className={`px-2 py-0.5 rounded-md text-xs font-medium border flex items-center gap-1.5 ${
              badgeStyles[badge.variant]
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${badgeDots[badge.variant]}`} />
            {badge.text}
          </span>
        )}
      </div>

      <div className="mt-4">
        <h4 className="text-xs font-medium text-[#737373]">{title}</h4>
        <p className="text-[28px] leading-none font-medium text-[#171717] mt-2 tabular-nums">{value}</p>
        {subtitle && <p className="text-xs text-[#525252] mt-1.5">{subtitle}</p>}
      </div>
    </div>
  );
}
