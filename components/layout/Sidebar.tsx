'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Car,
  Users,
  FileText,
  Wrench,
  Receipt,
  AlertCircle,
  Building2,
  FileSpreadsheet,
  MapPin,
  Bell,
  CreditCard,
  Settings,
  HelpCircle,
  LogOut,
  X,
  Plus,
  Truck,
  Download,
  Smartphone,
  CheckCircle2
} from 'lucide-react';
import { useGarage } from '@/context/GarageContext';
import { useToast } from '@/context/ToastContext';
import { usePWA } from '@/context/PWAContext';

interface SidebarProps {
  onCloseMobile?: () => void;
}

export function Sidebar({ onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { openModal, settings } = useGarage();
  const { showToast } = useToast();
  const { openInstallModal, isStandalone } = usePWA();

  const navSections = [
    {
      title: 'Fleet management',
      items: [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Vehicles', href: '/vehicles', icon: Car },
        { name: 'Drivers', href: '/drivers', icon: Users },
        { name: 'Document Locker', href: '/documents', icon: FileText },
        { name: 'Maintenance', href: '/services', icon: Wrench },
        { name: 'Expenses', href: '/expenses', icon: Receipt },
        { name: 'Challans & Fines', href: '/challans', icon: AlertCircle },
        { name: 'Service Providers', href: '/service-providers', icon: Building2 },
        { name: 'Reports & Export', href: '/reports', icon: FileSpreadsheet },
        { name: 'Branches', href: '/branches', icon: MapPin },
      ],
    },
    {
      title: 'System & preferences',
      items: [
        { name: 'Expiry Reminders', href: '/reminders', icon: Bell },
        { name: 'Billing & Plans', href: '/billing', icon: CreditCard },
        { name: 'Settings', href: '/settings', icon: Settings },
        { name: 'Help & Support', href: '/support', icon: HelpCircle },
      ],
    },
  ];

  const handleLogout = () => {
    showToast('info', 'Logged Out', 'Mock session ended. Redirecting to sign in...');
    router.push('/auth/login');
  };

  return (
    <aside className="w-64 bg-white text-[#171717] flex flex-col h-full shrink-0 select-none border-r border-black/[0.08] relative overflow-hidden">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-black/[0.08]">
        <Link href="/dashboard" className="flex items-center gap-2.5 group">
          <img
            src="/images/webrajya_logo_badge.png"
            alt="WebRajya My Garage Logo"
            className="w-9 h-9 object-contain shrink-0"
          />
          <div>
            <span className="font-semibold text-[#171717] text-sm leading-none block">
              WebRajya
            </span>
            <p className="text-xs text-[#525252] mt-0.5 leading-none">
              My Garage
            </p>
          </div>
        </Link>

        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="md:hidden text-[#737373] hover:text-[#171717] p-1 rounded-lg hover:bg-neutral-100 transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Quick Action Button */}
      <div className="p-4">
        <button
          onClick={() => {
            openModal('vehicle');
            if (onCloseMobile) onCloseMobile();
          }}
          className="w-full h-9 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-[13px] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
        >
          <Plus className="w-4 h-4 text-white" strokeWidth={1.5} />
          Add vehicle
        </button>
      </div>

      {/* Navigation Sections */}
      <nav className="flex-1 px-3 pb-4 overflow-y-auto">
        {navSections.map((section, idx) => (
          <div key={idx} className={idx > 0 ? 'mt-6' : 'mt-2'}>
            <h4 className="px-3 text-xs font-medium text-[#737373] mb-2">
              {section.title}
            </h4>
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== '/dashboard' && pathname?.startsWith(item.href));
                const Icon = item.icon;

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={onCloseMobile}
                    className={`flex items-center gap-2.5 px-3 h-9 rounded-lg text-[13px] transition-colors ${
                      isActive
                        ? 'bg-[#2563EB]/10 text-[#1D4ED8] font-medium'
                        : 'text-[#525252] hover:text-[#171717] hover:bg-[#f4f4f5] font-normal'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#2563EB]' : 'text-[#737373]'
                      }`}
                      strokeWidth={1.5}
                    />
                    <span className="truncate">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* PWA Install Entry */}
      <div className="px-4 py-3 border-t border-black/[0.08]">
        <button
          onClick={() => {
            if (onCloseMobile) onCloseMobile();
            openInstallModal();
          }}
          className="w-full h-9 flex items-center justify-between px-3 rounded-lg bg-[#f4f4f5] hover:bg-neutral-200/70 border border-black/[0.08] text-[#171717] font-medium text-xs transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Download className="w-4 h-4 text-[#525252]" strokeWidth={1.5} />
            <span>{isStandalone ? 'App mode active' : 'Install app'}</span>
          </div>
        </button>
      </div>

      {/* Bottom User Card & Logout */}
      <div className="p-4 border-t border-black/[0.08] bg-white">
        <div className="flex items-center gap-3 mb-3 p-2 rounded-lg bg-[#fafafa] border border-black/[0.08]">
          <img
            src={
              settings.avatarUrl ||
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
            }
            alt="User Avatar"
            className="w-8 h-8 rounded-full object-cover border border-black/[0.08]"
          />
          <div className="flex-1 min-w-0">
            <h5 className="text-xs font-medium text-[#171717] truncate">{settings.name}</h5>
            <p className="text-[11px] text-[#737373] truncate">{settings.email || 'Fleet administrator'}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full h-9 flex items-center justify-center gap-2 px-3 rounded-lg text-xs font-medium text-[#525252] hover:text-[#dc2626] hover:bg-red-50/60 transition-colors border border-black/[0.08] cursor-pointer"
        >
          <LogOut className="w-4 h-4" strokeWidth={1.5} />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
