import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  Ticket,
  TicketSchema,
} from 'src/modules/tickets/schemas/ticket.schema';
import { TicketsController } from 'src/modules/tickets/tickets.controller';
import { TicketsService } from 'src/modules/tickets/tickets.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Ticket.name, schema: TicketSchema }]),
    /* forFeature() 
          - MongooseModule config method
          - defines models that should be registered in the current scope */
  ],
  controllers: [TicketsController],
  providers: [TicketsService],
  exports: [],
})
export class TicketsModule {}
