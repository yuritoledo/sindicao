import type { Complaint, Work, Fine, Occurrence } from '@/types';
import { mockComplaints, mockWorks, mockFines, mockOccurrences } from './mock-data';

const STORAGE_KEYS = {
  COMPLAINTS: 'condo_complaints',
  WORKS: 'condo_works',
  FINES: 'condo_fines',
  OCCURRENCES: 'condo_occurrences',
};

export const storage = {
  getComplaints: (): Complaint[] => {
    const data = localStorage.getItem(STORAGE_KEYS.COMPLAINTS);
    return data ? JSON.parse(data) : mockComplaints;
  },
  saveComplaints: (complaints: Complaint[]) => {
    localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(complaints));
  },

  getWorks: (): Work[] => {
    const data = localStorage.getItem(STORAGE_KEYS.WORKS);
    return data ? JSON.parse(data) : mockWorks;
  },
  saveWorks: (works: Work[]) => {
    localStorage.setItem(STORAGE_KEYS.WORKS, JSON.stringify(works));
  },

  getFines: (): Fine[] => {
    const data = localStorage.getItem(STORAGE_KEYS.FINES);
    return data ? JSON.parse(data) : mockFines;
  },
  saveFines: (fines: Fine[]) => {
    localStorage.setItem(STORAGE_KEYS.FINES, JSON.stringify(fines));
  },

  getOccurrences: (): Occurrence[] => {
    const data = localStorage.getItem(STORAGE_KEYS.OCCURRENCES);
    return data ? JSON.parse(data) : mockOccurrences;
  },
  saveOccurrences: (occurrences: Occurrence[]) => {
    localStorage.setItem(STORAGE_KEYS.OCCURRENCES, JSON.stringify(occurrences));
  },
};
