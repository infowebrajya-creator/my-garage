'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Car,
  FileText,
  Receipt,
  Menu
} from 'lucide-react';

interface MobileBottomNavProps {
  onOpenMobileMenu: () => void;
}

export function MobileBottomNav({ onOpenMobileMenu }: MobileBottomNavProps) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Vehicles', href: '/vehicles', icon: Car },
    { name: 'Documents', href: '/documents', icon: FileText },
    { name: 'Expenses', href: '/expenses', icon: Receipt },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-t border-black/[0.08] px-3 py-2">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== '/dashboard' && pathname?.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center gap-1 min-w-[56px] min-h-[44px] justify-center rounded-lg transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#2563EB] font-medium'
                  : 'text-[#737373] hover:text-[#171717] font-normal'
              }`}
            >
              <div
                className={`p-1.5 rounded-lg transition-colors ${
                  isActive ? 'bg-[#2563EB]/10 text-[#2563EB]' : 'text-[#737373]'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <span className="text-[11px] leading-none">{item.name}</span>
            </Link>
          );
        })}

        {/* Menu Drawer Button */}
        <button
          onClick={onOpenMobileMenu}
          className="flex flex-col items-center gap-1 min-w-[56px] min-h-[44px] justify-center rounded-lg text-[#737373] hover:text-[#171717] transition-colors cursor-pointer"
        >
          <div className="p-1.5 rounded-lg text-[#737373]">
            <Menu className="w-4 h-4" strokeWidth={1.5} />
          </div>
          <span className="text-[11px] leading-none">Menu</span>
        </button>
      </div>
    </nav>
  );
}
