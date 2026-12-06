import { 
  Vehicle, 
  DocumentRecord, 
  ServiceRecord, 
  Expense, 
  Reminder, 
  UserSettings,
  Driver,
  TripRecord,
  ChallanRecord
} from '@/types';
import { garageRepository } from './repository';
import { 
  INITIAL_VEHICLES,
  INITIAL_DOCUMENTS, 
  INITIAL_SERVICES, 
  INITIAL_EXPENSES, 
  INITIAL_REMINDERS, 
  INITIAL_DRIVERS, 
  INITIAL_TRIPS, 
  INITIAL_CHALLANS,
  INITIAL_USER_SETTINGS
} from './mock-data';

const DEMO_CLEANED_FLAG = 'mygarage_demo_v2_seeded';

const clearLegacyDemoDataOnce = () => {
  if (typeof window === 'undefined') return;
  try {
    if (localStorage.getItem(DEMO_CLEANED_FLAG) === '1') return;
    [
      'nandan_vehicles_v1',
      'nandan_documents_v1',
      'nandan_services_v1',
      'nandan_expenses_v1',
      'nandan_reminders_v1',
      'nandan_drivers_v1',
      'nandan_trips_v1',
      'nandan_challans_v1',
      'nandan_settings_v1',
    ].forEach((k) => localStorage.removeItem(k));
    localStorage.setItem(DEMO_CLEANED_FLAG, '1');
  } catch {
    // Safe fail
  }
};

const getStoredData = <T>(key: string, initialData: T[]): T[] => {
  if (typeof window === 'undefined') return initialData;
  clearLegacyDemoDataOnce();
  try {
    const item = localStorage.getItem(key);
    if (item === null) return initialData;
    const parsed = JSON.parse(item);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return initialData;
  } catch {
    return initialData;
  }
};

const safeSetItem = (key: string, value: unknown): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`[MyGarage Storage Error] Failed to persist ${key}:`, error);
    return false;
  }
};

/**
 * StorageService wrapper maintaining synchronous backwards compatibility
 * while delegating storage management to garageRepository.
 */
export const StorageService = {
  getVehicles: (): Vehicle[] => getStoredData('nandan_vehicles_v1', INITIAL_VEHICLES),
  saveVehicles: (vehicles: Vehicle[]): void => {
    safeSetItem('nandan_vehicles_v1', vehicles);
    garageRepository.saveVehicles(vehicles);
  },

  getDocuments: (): DocumentRecord[] => getStoredData('nandan_documents_v1', INITIAL_DOCUMENTS),
  saveDocuments: (docs: DocumentRecord[]): void => {
    safeSetItem('nandan_documents_v1', docs);
    garageRepository.saveDocuments(docs);
  },

  getServices: (): ServiceRecord[] => getStoredData('nandan_services_v1', INITIAL_SERVICES),
  saveServices: (services: ServiceRecord[]): void => {
    safeSetItem('nandan_services_v1', services);
    garageRepository.saveServices(services);
  },

  getExpenses: (): Expense[] => getStoredData('nandan_expenses_v1', INITIAL_EXPENSES),
  saveExpenses: (expenses: Expense[]): void => {
    safeSetItem('nandan_expenses_v1', expenses);
    garageRepository.saveExpenses(expenses);
  },

  getReminders: (): Reminder[] => getStoredData('nandan_reminders_v1', INITIAL_REMINDERS),
  saveReminders: (reminders: Reminder[]): void => {
    safeSetItem('nandan_reminders_v1', reminders);
    garageRepository.saveReminders(reminders);
  },

  getSettings: (): UserSettings => {
    if (typeof window !== 'undefined') {
      try {
        const item = localStorage.getItem('nandan_settings_v1');
        if (item) return JSON.parse(item);
      } catch {
        // Fallthrough
      }
    }
    return INITIAL_USER_SETTINGS;
  },
  saveSettings: (settings: UserSettings): void => {
    safeSetItem('nandan_settings_v1', settings);
    garageRepository.saveSettings(settings);
  },

  getDrivers: (): Driver[] => getStoredData('nandan_drivers_v1', INITIAL_DRIVERS),
  saveDrivers: (drivers: Driver[]): void => {
    safeSetItem('nandan_drivers_v1', drivers);
  },

  getTrips: (): TripRecord[] => getStoredData('nandan_trips_v1', INITIAL_TRIPS),
  saveTrips: (trips: TripRecord[]): void => {
    safeSetItem('nandan_trips_v1', trips);
  },

  getChallans: (): ChallanRecord[] => getStoredData('nandan_challans_v1', INITIAL_CHALLANS),
  saveChallans: (challans: ChallanRecord[]): void => {
    safeSetItem('nandan_challans_v1', challans);
  },

  resetAll: (): void => {
    garageRepository.resetData();
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('nandan_vehicles_v1');
        localStorage.removeItem('nandan_documents_v1');
        localStorage.removeItem('nandan_services_v1');
        localStorage.removeItem('nandan_expenses_v1');
        localStorage.removeItem('nandan_reminders_v1');
        localStorage.removeItem('nandan_drivers_v1');
        localStorage.removeItem('nandan_trips_v1');
        localStorage.removeItem('nandan_challans_v1');
        localStorage.removeItem('nandan_settings_v1');
      } catch {
        // Safe fail
      }
    }
  }
};
