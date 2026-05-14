import { IsEnum, IsNotEmpty } from 'class-validator';
import { TicketStatus } from 'src/modules/tickets/schemas/ticket.schema';

export class UpdateTicketStatusDto {
  @IsEnum(TicketStatus)
  @IsNotEmpty()
  status!: TicketStatus;
}
