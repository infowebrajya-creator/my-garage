'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  Search,
  Bell,
  Settings,
  CreditCard,
  LogOut,
  AlertTriangle,
  ChevronRight,
  CheckCircle2,
  X,
  Download,
  Smartphone
} from 'lucide-react';
import { useGarage } from '@/context/GarageContext';
import { usePWA } from '@/context/PWAContext';
import { getDaysRemaining } from '@/lib/utils';

interface HeaderProps {
  onOpenMobileSidebar: () => void;
}

export function Header({ onOpenMobileSidebar }: HeaderProps) {
  const pathname = usePathname();
  const { searchQuery, setSearchQuery, documents, reminders, settings, vehicles } = useGarage();
  const { openInstallModal, isStandalone, isInstalled } = usePWA();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Keyboard shortcut Ctrl+K to focus search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const searchEl = document.getElementById('global-search-input');
        if (searchEl) searchEl.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getPageInfo = () => {
    if (pathname.startsWith('/vehicles/')) return { title: 'Vehicle Overview', category: 'Fleet Details' };
    switch (pathname) {
      case '/vehicles':
        return { title: 'My Vehicles', category: 'Garage Fleet' };
      case '/documents':
        return { title: 'Document Locker', category: 'Legal & Expiries' };
      case '/services':
        return { title: 'Service History', category: 'Maintenance Ledger' };
      case '/expenses':
        return { title: 'Expense Tracking', category: 'Financial Analytics' };
      case '/reminders':
        return { title: 'Expiry Reminders', category: 'Alerts & Schedules' };
      case '/billing':
        return { title: 'Billing & Plans', category: 'Subscription Tiers' };
      case '/settings':
        return { title: 'Account Settings', category: 'User System' };
      case '/support':
        return { title: 'Help & Support', category: 'Knowledgebase' };
      default:
        return { title: 'Dashboard', category: 'System Overview' };
    }
  };

  const { title, category } = getPageInfo();

  const expiringDocs = documents.filter((d) => {
    const days = getDaysRemaining(d.expiryDate);
    return days <= 30;
  });

  const activeReminders = reminders.filter((r) => !r.completed);
  const notificationCount = expiringDocs.length + activeReminders.length;

  return (
    <header className="h-16 bg-[#fafafa]/90 backdrop-blur-sm border-b border-black/[0.08] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Mobile Drawer Trigger & Breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileSidebar}
          className="md:hidden p-2 text-[#525252] hover:text-[#171717] hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
          aria-label="Open Navigation Drawer"
        >
          <Menu className="w-5 h-5" strokeWidth={1.5} />
        </button>

        <img
          src="/images/webrajya_logo_badge.png"
          alt="WebRajya My Garage Logo"
          className="w-8 h-8 object-contain shrink-0 md:hidden"
        />

        <div>
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#737373]">
            <span>WebRajya My Garage</span>
            <ChevronRight className="w-3 h-3 text-[#737373]" strokeWidth={1.5} />
            <span className="text-[#525252] font-medium">{category}</span>
          </div>
          <h1 className="text-base sm:text-lg font-medium text-[#171717] leading-tight">{title}</h1>
        </div>
      </div>

      {/* Global Search Input */}
      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <div className="relative">
          <Search className="w-4 h-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
          <input
            id="global-search-input"
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-9 pr-12 rounded-lg bg-white border border-black/[0.08] hover:border-black/[0.16] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 text-[13px] text-[#171717] transition-colors placeholder:text-[#737373]"
          />
          {searchQuery ? (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#737373] hover:text-[#171717] p-0.5 rounded"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          ) : (
            <kbd className="hidden sm:inline-block absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[11px] font-mono text-[#737373] bg-[#f4f4f5] border border-black/[0.08] rounded">
              ⌘K
            </kbd>
          )}
        </div>
      </div>

      {/* Right Actions: Install App, Notifications & Profile Dropdown */}
      <div className="flex items-center gap-2">
        {/* PWA Install Button */}
        {isStandalone ? (
          <span className="hidden sm:flex items-center gap-1.5 px-2.5 h-9 bg-emerald-50 text-[#16a34a] border border-emerald-200/80 rounded-lg text-xs font-medium">
            <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
            <span>App mode</span>
          </span>
        ) : (
          <button
            onClick={openInstallModal}
            className="flex items-center gap-1.5 px-3 h-9 bg-white hover:bg-[#f4f4f5] text-[#171717] border border-black/[0.08] rounded-lg text-xs font-medium transition-colors cursor-pointer"
            title="Install app"
          >
            <Download className="w-4 h-4 text-[#525252]" strokeWidth={1.5} />
            <span className="hidden sm:inline">Install app</span>
          </button>
        )}

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="w-9 h-9 rounded-lg text-[#525252] hover:text-[#171717] hover:bg-[#f4f4f5] transition-colors relative border border-transparent hover:border-black/[0.08] flex items-center justify-center cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" strokeWidth={1.5} />
            {notificationCount > 0 && (
              <span className="absolute top-1 right-1 min-w-4 h-4 px-1 bg-[#dc2626] text-white text-[10px] font-medium tabular-nums rounded-full flex items-center justify-center">
                {notificationCount}
              </span>
            )}
          </button>

          {/* Notification Popover Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-black/[0.08] z-50 p-4">
              <div className="flex items-center justify-between pb-3 border-b border-black/[0.08] mb-3">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#525252]" strokeWidth={1.5} />
                  <h4 className="font-medium text-sm text-[#171717]">Notifications &amp; expiries</h4>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#737373]">
                  {notificationCount} active
                </span>
              </div>

              <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
                {notificationCount === 0 ? (
                  <div className="py-6 text-center text-xs text-[#737373] flex flex-col items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#16a34a]" strokeWidth={1.5} />
                    <span>All documents and reminders are up to date</span>
                  </div>
                ) : (
                  <>
                    {expiringDocs.map((doc) => {
                      const days = getDaysRemaining(doc.expiryDate);
                      const veh = vehicles.find((v) => v.id === doc.vehicleId);
                      const isExpired = days < 0;

                      return (
                        <Link
                          key={doc.id}
                          href="/documents"
                          onClick={() => setShowNotifications(false)}
                          className={`p-3 rounded-lg border flex items-start gap-2.5 transition-colors ${
                            isExpired
                              ? 'bg-red-50/60 border-red-200/80 text-[#171717] hover:bg-red-50'
                              : 'bg-amber-50/60 border-amber-200/80 text-[#171717] hover:bg-amber-50'
                          }`}
                        >
                          <AlertTriangle
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isExpired ? 'text-[#dc2626]' : 'text-amber-600'
                            }`}
                            strokeWidth={1.5}
                          />
                          <div className="flex-1 text-xs">
                            <div className="font-medium">
                              {veh?.name || 'Vehicle'} - {doc.type}
                            </div>
                            <div className="text-xs text-[#525252] mt-0.5 tabular-nums">
                              {isExpired
                                ? `Expired ${Math.abs(days)} days ago`
                                : `Expiring in ${days} days`}
                            </div>
                          </div>
                        </Link>
                      );
                    })}

                    {activeReminders.map((rem) => (
                      <Link
                        key={rem.id}
                        href="/reminders"
                        onClick={() => setShowNotifications(false)}
                        className="p-3 rounded-lg border border-black/[0.08] bg-[#fafafa] hover:bg-[#f4f4f5] flex items-start gap-2.5 transition-colors text-xs"
                      >
                        <Bell className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" strokeWidth={1.5} />
                        <div>
                          <div className="font-medium text-[#171717]">{rem.title}</div>
                          <div className="text-[#737373] text-xs mt-0.5 tabular-nums">Due: {rem.dueDate}</div>
                        </div>
                      </Link>
                    ))}
                  </>
                )}
              </div>

              <div className="pt-3 mt-3 border-t border-black/[0.08] text-center">
                <Link
                  href="/reminders"
                  onClick={() => setShowNotifications(false)}
                  className="text-xs font-medium text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                >
                  Manage all reminders &rarr;
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#f4f4f5] transition-colors border border-transparent hover:border-black/[0.08] cursor-pointer"
          >
            <img
              src={
                settings.avatarUrl ||
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
              }
              alt="Avatar"
              className="w-8 h-8 rounded-full object-cover border border-black/[0.08]"
            />
            <div className="hidden lg:block text-left">
              <div className="text-xs font-medium text-[#171717] leading-none">{settings.name}</div>
              <div className="text-[11px] text-[#737373] mt-1 leading-none">
                Fleet administrator
              </div>
            </div>
          </button>

          {/* Profile Menu Dropdown */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-black/[0.08] z-50 p-2">
              <div className="px-3 py-2.5 border-b border-black/[0.08] mb-1">
                <p className="text-xs font-medium text-[#171717]">{settings.name}</p>
                <p className="text-xs text-[#737373] truncate mt-0.5">{settings.email}</p>
              </div>

              <Link
                href="/settings"
                onClick={() => setShowProfileMenu(false)}
                className="flex items-center gap-2.5 px-3 h-9 text-xs text-[#525252] hover:text-[#171717] hover:bg-[#f4f4f5] rounded-lg transition-colors font-medium"
              >
                <Settings className="w-4 h-4 text-[#737373]" strokeWidth={1.5} />
                <span>Account settings</span>
              </Link>

              <Link
                href="/billing"
                onClick={() => setShowProfileMenu(false)}
                className="flex items-center gap-2.5 px-3 h-9 text-xs text-[#525252] hover:text-[#171717] hover:bg-[#f4f4f5] rounded-lg transition-colors font-medium"
              >
                <CreditCard className="w-4 h-4 text-[#737373]" strokeWidth={1.5} />
                <span>Billing &amp; subscription</span>
              </Link>

              <button
                onClick={() => {
                  setShowProfileMenu(false);
                  openInstallModal();
                }}
                className="w-full flex items-center gap-2.5 px-3 h-9 text-xs text-[#525252] hover:text-[#171717] hover:bg-[#f4f4f5] rounded-lg transition-colors font-medium cursor-pointer text-left"
              >
                <Download className="w-4 h-4 text-[#737373]" strokeWidth={1.5} />
                <span>{isStandalone ? 'App mode details' : 'Install app'}</span>
              </button>

              <div className="border-t border-black/[0.08] my-1 pt-1">
                <Link
                  href="/auth/login"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2.5 px-3 h-9 text-xs text-[#dc2626] hover:bg-red-50/60 rounded-lg transition-colors font-medium"
                >
                  <LogOut className="w-4 h-4" strokeWidth={1.5} />
                  <span>Sign out</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
