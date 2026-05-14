import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TicketDocument = Ticket & Document;

export enum TicketStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
}

export enum TicketPriority {
  CRITICAL = 'CRITICAL',
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
}

@Schema({ timestamps: true })
export class Ticket {
  @Prop({ required: true, trim: true, minlength: 5, maxlength: 20 })
  title!: string;

  @Prop({ required: true, trim: true, maxlength: 500 })
  description!: string;

  @Prop({
    type: String,
    enum: Object.values(TicketStatus),
    default: TicketStatus.OPEN,
  })
  status!: TicketStatus;

  @Prop({
    type: String,
    enum: Object.values(TicketPriority),
    default: TicketPriority.MEDIUM,
  })
  priority!: TicketPriority;

  @Prop({ required: true, trim: true, maxlength: 50 })
  reporter!: string;

  @Prop({ required: true, trim: true, maxlength: 50 })
  assignee!: string;
}

export const TicketSchema = SchemaFactory.createForClass(Ticket);
