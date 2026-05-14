import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { Roles } from 'src/common/decorators/roles.decorator';
import { PRIORITY, STATUS } from 'src/common/types';
import { CreateTicketDto } from 'src/modules/tickets/dto/create-ticket.dto';
import { UpdateTicketStatusDto } from 'src/modules/tickets/dto/update-ticket-status.dto';
import { UpdateTicketDto } from 'src/modules/tickets/dto/update-ticket.dto';
import {
  TicketDocument,
  TicketPriority,
  TicketStatus,
} from 'src/modules/tickets/schemas/ticket.schema';
import { TicketsService } from 'src/modules/tickets/tickets.service';
import { UserRole } from 'src/modules/user/schemas/user.schema';

@Controller({ path: 'tickets', version: '1' })
export class TicketsController {
  constructor(private ticketService: TicketsService) {}

  @Roles(UserRole.ADMIN)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createTicketDto: CreateTicketDto): Promise<TicketDocument> {
    return this.ticketService.create(createTicketDto); // Nest will handle the Promise resolution here
  }

  @Roles(UserRole.USER, UserRole.ADMIN)
  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(
    @Query('limit', new DefaultValuePipe(5), ParseIntPipe) limit: number,
    @Query(
      'status',
      new ParseEnumPipe(STATUS, {
        optional: true,
      }),
    )
    status: TicketStatus,
    @Query(
      'priority',
      new ParseEnumPipe(PRIORITY, {
        optional: true,
      }),
    )
    priority: TicketPriority,
  ) {
    return this.ticketService.findAll({ limit, status, priority });
  }

  @Roles(UserRole.USER, UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ticketService.findOne(id);
  }

  @Roles(UserRole.USER, UserRole.ADMIN)
  @Patch(':id')
  updateStatus(
    @Param('id') id: string,
    @Body() updateStatusDto: UpdateTicketStatusDto,
  ) {
    return this.ticketService.updateStatus(id, updateStatusDto);
  }

  @Roles(UserRole.ADMIN)
  @Put(':id')
  update(@Param('id') id: string, @Body() updateTicketDto: UpdateTicketDto) {
    return this.ticketService.update(id, updateTicketDto);
  }

  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ticketService.delete(id);
  }
}
