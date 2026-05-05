import { Injectable } from '@nestjs/common';
import { ITicket, StatusStrings } from 'src/common/types';

@Injectable()
export class TicketsService {
  // private readonly tickets: ITicket[] = [];
  private readonly tickets: ITicket[] = [
    {
      id: 'TCK-1001',
      title: 'Login page crashes on submit',
      description:
        'Users experience a blank screen after submitting the login form with valid credentials.',
      status: 'OPEN',
      priority: 'HIGH',
      reporter: 'john.doe',
      assignee: 'jane.smith',
      createdAt: '2026-05-03T10:15:00Z',
      updatedAt: '2026-05-03T10:15:00Z',
    },
    {
      id: 'TCK-1002',
      title: 'Profile image upload fails',
      description:
        'Uploading PNG files larger than 5MB results in a server error.',
      status: 'IN_PROGRESS',
      priority: 'MEDIUM',
      reporter: 'alice.wong',
      assignee: 'michael.lee',
      createdAt: '2026-05-02T08:20:00Z',
      updatedAt: '2026-05-03T09:10:00Z',
    },
    {
      id: 'TCK-1003',
      title: 'Search results not loading',
      description:
        'Search API returns timeout errors during peak traffic hours.',
      status: 'OPEN',
      priority: 'CRITICAL',
      reporter: 'david.clark',
      assignee: 'sarah.jones',
      createdAt: '2026-05-01T14:45:00Z',
      updatedAt: '2026-05-01T15:00:00Z',
    },
    {
      id: 'TCK-1004',
      title: 'Dark mode styling issue',
      description: 'Buttons in dark mode have unreadable text contrast.',
      status: 'RESOLVED',
      priority: 'LOW',
      reporter: 'emma.wilson',
      assignee: 'liam.turner',
      createdAt: '2026-04-28T11:30:00Z',
      updatedAt: '2026-04-29T16:45:00Z',
    },
    {
      id: 'TCK-1005',
      title: 'Email notifications delayed',
      description: 'Transactional emails are being delivered 15 minutes late.',
      status: 'OPEN',
      priority: 'HIGH',
      reporter: 'noah.evans',
      assignee: 'olivia.martin',
      createdAt: '2026-05-03T07:10:00Z',
      updatedAt: '2026-05-03T07:15:00Z',
    },
    {
      id: 'TCK-1006',
      title: 'Payment gateway timeout',
      description:
        'Checkout process fails intermittently during payment confirmation.',
      status: 'IN_PROGRESS',
      priority: 'CRITICAL',
      reporter: 'sophia.brown',
      assignee: 'ethan.moore',
      createdAt: '2026-05-02T13:25:00Z',
      updatedAt: '2026-05-03T10:00:00Z',
    },
    {
      id: 'TCK-1007',
      title: 'Mobile menu overlaps content',
      description:
        'Navigation drawer covers page content incorrectly on smaller screens.',
      status: 'OPEN',
      priority: 'MEDIUM',
      reporter: 'lucas.hall',
      assignee: 'mia.robinson',
      createdAt: '2026-05-01T09:40:00Z',
      updatedAt: '2026-05-01T09:50:00Z',
    },
    {
      id: 'TCK-1008',
      title: 'API documentation outdated',
      description:
        'Several endpoints in the documentation no longer match production responses.',
      status: 'RESOLVED',
      priority: 'LOW',
      reporter: 'charlotte.king',
      assignee: 'benjamin.scott',
      createdAt: '2026-04-27T15:00:00Z',
      updatedAt: '2026-04-30T12:00:00Z',
    },
    {
      id: 'TCK-1009',
      title: 'Session expires too early',
      description: 'Users are logged out after only 10 minutes of inactivity.',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      reporter: 'amelia.green',
      assignee: 'daniel.adams',
      createdAt: '2026-05-02T17:35:00Z',
      updatedAt: '2026-05-03T08:45:00Z',
    },
    {
      id: 'TCK-1010',
      title: 'Export CSV generates empty file',
      description: 'Exporting reports to CSV produces files with headers only.',
      status: 'OPEN',
      priority: 'MEDIUM',
      reporter: 'henry.baker',
      assignee: 'grace.carter',
      createdAt: '2026-05-03T06:50:00Z',
      updatedAt: '2026-05-03T06:55:00Z',
    },
  ];
  create(ticket: ITicket) {
    console.log(ticket);
    this.tickets.push(ticket);
  }
  findAll({ limit = 20, ...filters }): ITicket[] {
    let originalTickets = this.tickets.slice();
    for (const [key, value] of Object.entries(filters)) {
      originalTickets = originalTickets.filter((t) => t[key] === value);
    }
    return originalTickets.slice(0, Math.min(originalTickets.length, limit));
  }
  findOne(id: string): ITicket | undefined {
    return this.tickets.find((t) => t.id === id);
  }
  update(id: string, data: Partial<ITicket>): ITicket {
    const ticketIndex = this.tickets.findIndex((t) => t.id === id);
    this.tickets[ticketIndex] = {
      id,
      ...data,
    } as ITicket;

    return this.tickets[ticketIndex];
  }
  updateStatus(id: string, { status }: Partial<ITicket>): ITicket {
    const ticketIndex = this.tickets.findIndex((t) => t.id === id);
    this.tickets[ticketIndex].status = status as StatusStrings;
    return this.tickets[ticketIndex];
  }
  delete(id: string): ITicket | undefined {
    const ticket = this.tickets.find((t) => t.id === id);
    const index = this.tickets.findIndex((t) => t.id === id);
    if (index !== -1) {
      this.tickets.splice(index, 1);
      return ticket;
    }
  }
}
