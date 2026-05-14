import { IsIn, IsNotEmpty, IsString, Length, MaxLength } from 'class-validator';
import {
  TicketPriority,
  TicketStatus,
} from 'src/modules/tickets/schemas/ticket.schema';

export class CreateTicketDto {
  @IsString()
  @IsNotEmpty()
  @Length(5, 20)
  title!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500, {
    message: 'Description is too long maximum is $constraint1',
  })
  description!: string;

  @IsIn(['OPEN', 'IN_PROGRESS', 'RESOLVED'])
  status!: TicketStatus;

  @IsIn(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'])
  priority!: TicketPriority;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  reporter!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  assignee!: string;
}
