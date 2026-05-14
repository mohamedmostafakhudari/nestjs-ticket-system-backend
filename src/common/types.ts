export const STATUS = {
  RESOLVED: 'RESOLVED',
  IN_PROGRESS: 'IN_PROGRESS',
  OPEN: 'OPEN',
} as const;

export const PRIORITY = {
  CRITICAL: 'CRITICAL',
  HIGH: 'HIGH',
  MEDIUM: 'MEDIUM',
  LOW: 'LOW',
} as const;

export type StatusStrings = keyof typeof STATUS;

export interface ITicket {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  reporter: string;
  assignee: string;
  createdAt: Date;
  updatedAt: Date | null;
}

export class UpdateStatusDto {
  status!: StatusStrings;
}
