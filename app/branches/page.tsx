'use client';

import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { MapPin, Plus, Building2, Truck, Users } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function BranchesPage() {
  const { showToast } = useToast();

  const branches = [
    {
      id: 'br-1',
      name: 'Pune Chakan Logistics Hub',
      city: 'Pune',
      address: 'Plot 42, MIDC Phase II, Chakan, Pune',
      vehiclesCount: 2,
      driversCount: 2,
      manager: 'Rajesh Sharma',
    },
    {
      id: 'br-2',
      name: 'Indore Central Depot',
      city: 'Indore',
      address: 'Transport Nagar, AB Road, Indore',
      vehiclesCount: 1,
      driversCount: 1,
      manager: 'Vikram Patel',
    },
    {
      id: 'br-3',
      name: 'Surat Freight Terminal',
      city: 'Surat',
      address: 'Palsana Highway Hub, NH-48, Surat',
      vehiclesCount: 2,
      driversCount: 1,
      manager: 'Arvind Nair',
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs">
          <div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-indigo-600" />
              <h2 className="text-2xl font-medium text-slate-900 ">
                Fleet Branches & Terminals
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Manage multi-location branch hubs, vehicle allocation, and local
              transport managers
            </p>
          </div>

          <button
            onClick={() =>
              showToast('info', 'Add Branch', 'Opening branch creation form...')
            }
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add New Branch
          </button>
        </div>

        {branches.length === 0 ? (
          <div className="bg-white p-10 rounded-xl border border-black/[0.08] text-center space-y-2">
            <Building2 className="w-6 h-6 text-[#737373] mx-auto" strokeWidth={1.5} />
            <h3 className="text-sm font-medium text-[#171717]">No branches added</h3>
            <p className="text-xs text-[#737373]">Add your first fleet branch or depot to organize vehicles and drivers</p>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {branches.map((b) => (
            <div
              key={b.id}
              className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="px-3 py-1 bg-slate-100 text-slate-800 rounded-full text-xs font-bold border border-slate-200">
                  {b.city}
                </span>
              </div>

              <div>
                <h3 className="font-medium text-slate-900 text-base">
                  {b.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1">{b.address}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-slate-50 p-2.5 rounded-2xl border border-slate-100 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-blue-600" />
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Vehicles
                    </span>
                    <span className="font-medium text-slate-900 text-xs">
                      {b.vehiclesCount} Units
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-2xl border border-slate-100 flex items-center gap-2">
                  <Users className="w-4 h-4 text-indigo-600" />
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Drivers
                    </span>
                    <span className="font-medium text-slate-900 text-xs">
                      {b.driversCount} Staff
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>
    </AppLayout>
  );
}
