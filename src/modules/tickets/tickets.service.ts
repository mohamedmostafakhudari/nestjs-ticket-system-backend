import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, QueryFilter } from 'mongoose';
import {
  Ticket,
  TicketDocument,
} from 'src/modules/tickets/schemas/ticket.schema';

@Injectable()
export class TicketsService {
  constructor(@InjectModel(Ticket.name) private ticketModel: Model<Ticket>) {}

  async create(ticketData: Partial<Ticket>) {
    try {
      return await this.ticketModel.create(ticketData);
    } catch (error) {
      throw new ConflictException('Something went wrong' + ' ' + error);
    }
  }

  async findAll({
    limit = 20,
    ...filters
  }: {
    limit?: number;
  } & Partial<Ticket>): Promise<TicketDocument[] | null> {
    const query: QueryFilter<TicketDocument> = {};
    for (const [key, value] of Object.entries(filters) as [
      keyof Ticket,
      unknown,
    ][]) {
      if (value !== undefined && value !== null) {
        query[key] = value;
      }
    }
    try {
      const tickets = await this.ticketModel.find(query).limit(limit).exec();
      return tickets;
    } catch (error: unknown) {
      throw new InternalServerErrorException('Failed to fetch tickets');
    }
  }

  async findOne(id: string): Promise<TicketDocument | null> {
    return await this.ticketModel.findById(id).exec();
  }

  async update(
    id: string,
    data: Partial<Ticket>,
  ): Promise<TicketDocument | null> {
    return await this.ticketModel
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
  }

  async updateStatus(
    id: string,
    { status }: Partial<Ticket>,
  ): Promise<TicketDocument | null> {
    return await this.ticketModel
      .findOneAndUpdate({ _id: id }, { status }, { new: true })
      .exec();
  }

  async delete(id: string) {
    return await this.ticketModel.deleteOne({ _id: id }).exec();
  }
}
