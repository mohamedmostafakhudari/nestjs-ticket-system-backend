export const STATUS = {
  RESOLVED: 'RESOLVED',
  IN_PROGRESS: 'IN_PROGRESS',
  OPEN: 'OPEN',
} as const;

export type StatusStrings = keyof typeof STATUS;

export class CreateTicketDto {
  id!: string;
  title!: string;
  description!: string;
  status!: StatusStrings;
  priority!: string;
  reporter!: string;
  assignee!: string;
  createdAt!: string;
  updatedAt!: string;
}
export class UpdateTicketDto {
  title!: string;
  description!: string;
  status!: StatusStrings;
  priority!: string;
  reporter!: string;
  assignee!: string;
  createdAt!: string;
  updatedAt!: string;
}

export interface ITicket {
  id: string;
  title: string;
  description: string;
  status: StatusStrings;
  priority: string;
  reporter: string;
  assignee: string;
  createdAt: string;
  updatedAt: string;
}

export class UpdateStatusDto {
  status!: StatusStrings;
}
