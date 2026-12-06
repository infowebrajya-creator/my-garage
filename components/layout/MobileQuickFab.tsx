'use client';

import React, { useState } from 'react';
import { Plus, Fuel, Wrench, FileText, Car, Navigation } from 'lucide-react';
import { useGarage } from '@/context/GarageContext';

export function MobileQuickFab() {
  const [isOpen, setIsOpen] = useState(false);
  const { openModal } = useGarage();

  const handleAction = (action: () => void) => {
    setIsOpen(false);
    action();
  };

  return (
    <div className="fixed bottom-20 right-4 z-40 md:hidden print:hidden">
      {/* Expanded Menu Items */}
      {isOpen && (
        <div className="flex flex-col items-end gap-2 mb-3">
          <button
            onClick={() => handleAction(() => openModal('trip'))}
            className="flex items-center gap-2.5 bg-white text-[#171717] text-xs font-medium px-3 py-2 rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-black/[0.08] active:scale-[0.98] transition-colors"
          >
            <span>Start trip duty</span>
            <Navigation className="w-4 h-4 text-[#2563EB]" strokeWidth={1.5} />
          </button>

          <button
            onClick={() => handleAction(() => openModal('expense'))}
            className="flex items-center gap-2.5 bg-white text-[#171717] text-xs font-medium px-3 py-2 rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-black/[0.08] active:scale-[0.98] transition-colors"
          >
            <span>Log fuel or expense</span>
            <Fuel className="w-4 h-4 text-[#525252]" strokeWidth={1.5} />
          </button>

          <button
            onClick={() => handleAction(() => openModal('service'))}
            className="flex items-center gap-2.5 bg-white text-[#171717] text-xs font-medium px-3 py-2 rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-black/[0.08] active:scale-[0.98] transition-colors"
          >
            <span>Book service</span>
            <Wrench className="w-4 h-4 text-[#525252]" strokeWidth={1.5} />
          </button>

          <button
            onClick={() => handleAction(() => openModal('document'))}
            className="flex items-center gap-2.5 bg-white text-[#171717] text-xs font-medium px-3 py-2 rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-black/[0.08] active:scale-[0.98] transition-colors"
          >
            <span>Upload document</span>
            <FileText className="w-4 h-4 text-[#525252]" strokeWidth={1.5} />
          </button>

          <button
            onClick={() => handleAction(() => openModal('vehicle'))}
            className="flex items-center gap-2.5 bg-white text-[#171717] text-xs font-medium px-3 py-2 rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-black/[0.08] active:scale-[0.98] transition-colors"
          >
            <span>Add vehicle</span>
            <Car className="w-4 h-4 text-[#525252]" strokeWidth={1.5} />
          </button>
        </div>
      )}

      {/* Main Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Quick Actions"
        className={`w-12 h-12 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.12)] flex items-center justify-center text-white transition-colors active:scale-[0.98] ${
          isOpen ? 'bg-[#171717]' : 'bg-[#2563EB] hover:bg-[#1D4ED8]'
        }`}
      >
        <Plus className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-45' : ''}`} strokeWidth={1.5} />
      </button>

      {/* Backdrop overlay when open */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs z-[-1]"
        />
      )}
    </div>
  );
}
