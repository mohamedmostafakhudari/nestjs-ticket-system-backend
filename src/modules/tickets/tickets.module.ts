import { Module } from '@nestjs/common';
import { TicketsController } from 'src/modules/tickets/tickets.controller';
import { TicketsService } from 'src/modules/tickets/tickets.service';

@Module({
  imports: [],
  controllers: [TicketsController],
  providers: [TicketsService],
  exports: [],
})
export class TicketsModule {}
