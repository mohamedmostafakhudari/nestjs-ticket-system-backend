import { PartialType } from '@nestjs/mapped-types';
import { CreateTicketDto } from 'src/modules/tickets/dto/create-ticket.dto';

export class UpdateTicketDto extends PartialType(CreateTicketDto) {}
