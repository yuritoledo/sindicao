import type { Complaint, Work, Fine, Occurrence } from '../types';

export const mockComplaints: Complaint[] = [
  {
    id: '1',
    title: 'Vazamento no corredor',
    description: 'Há um vazamento vindo do teto no corredor do 5º andar.',
    residentName: 'João Silva',
    unit: '502',
    status: 'in-progress',
    createdAt: '2023-10-01T10:00:00Z',
    updatedAt: '2023-10-02T14:30:00Z',
  },
  {
    id: '2',
    title: 'Barulho excessivo',
    description: 'Som alto após as 22h vindo da unidade 304.',
    residentName: 'Maria Oliveira',
    unit: '301',
    status: 'completed',
    createdAt: '2023-09-28T22:15:00Z',
    updatedAt: '2023-09-29T09:00:00Z',
  },
];

export const mockWorks: Work[] = [
  {
    id: '1',
    title: 'Pintura da Fachada',
    description: 'Revitalização da pintura externa do bloco A.',
    startDate: '2023-10-15',
    endDate: '2023-11-15',
    status: 'pending',
    location: 'Bloco A',
  },
  {
    id: '2',
    title: 'Manutenção do Elevador',
    description: 'Troca de cabos e modernização do painel.',
    startDate: '2023-10-05',
    endDate: '2023-10-10',
    status: 'in-progress',
    location: 'Elevador Social',
  },
];

export const mockFines: Fine[] = [
  {
    id: '1',
    title: 'Multa por barulho',
    residentName: 'Carlos Santos',
    unit: '304',
    amount: 500.00,
    date: '2023-09-30',
    status: 'pending',
    reason: 'Reincidência de barulho após horário permitido.',
  },
];

export const mockOccurrences: Occurrence[] = [
  {
    id: '1',
    title: 'Queda de energia',
    description: 'Falta de luz parcial na área comum.',
    type: 'maintenance',
    date: '2023-10-03T18:00:00Z',
    location: 'Área da piscina',
  },
];
