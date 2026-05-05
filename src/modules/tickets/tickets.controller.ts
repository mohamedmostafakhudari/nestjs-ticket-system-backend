import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import {
  CreateTicketDto,
  UpdateStatusDto,
  UpdateTicketDto,
} from 'src/common/types';
import { TicketsService } from 'src/modules/tickets/tickets.service';

@Controller({ path: 'tickets', version: '1' })
export class TicketsController {
  constructor(private ticketService: TicketsService) {}
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createTicketDto: CreateTicketDto) {
    this.ticketService.create(createTicketDto);
  }
  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  updateStatus(
    @Res({ passthrough: true }) res: Response,
    @Param('id') id: string,
    @Body() updateStatusDto: UpdateStatusDto,
  ) {
    if (
      !updateStatusDto ||
      !updateStatusDto.status ||
      !['OPEN', 'RESOLVED', 'IN_PROGRESS'].includes(updateStatusDto.status)
    ) {
      return res
        .status(HttpStatus.BAD_REQUEST)
        .json({ message: 'Bad Request' });
    }
    return this.ticketService.updateStatus(id, updateStatusDto);
  }
  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(@Query() query: any) {
    return this.ticketService.findAll(query);
  }
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  findOne(@Param('id') id: string) {
    return this.ticketService.findOne(id);
  }
  @Put(':id')
  @HttpCode(HttpStatus.OK)
  update(@Param('id') id: string, @Body() updateTicketDto: UpdateTicketDto) {
    return this.ticketService.update(id, updateTicketDto);
  }
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string) {
    return this.ticketService.delete(id);
  }
}
