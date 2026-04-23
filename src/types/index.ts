export type Status = 'pending' | 'in-progress' | 'completed' | 'cancelled';

export interface Complaint {
  id: string;
  title: string;
  description: string;
  residentName: string;
  unit: string;
  status: Status;
  createdAt: string;
  updatedAt: string;
}

export interface Work {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  status: Status;
  budget?: number;
  location: string;
}

export interface Fine {
  id: string;
  title: string;
  residentName: string;
  unit: string;
  amount: number;
  date: string;
  status: 'pending' | 'paid' | 'cancelled';
  reason: string;
}

export interface Occurrence {
  id: string;
  title: string;
  description: string;
  type: 'maintenance' | 'security' | 'event' | 'other';
  date: string;
  location: string;
  involvedParties?: string;
}
