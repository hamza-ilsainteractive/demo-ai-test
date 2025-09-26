import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SupportTicket } from './entities/support-ticket.entity';
import { CreateSupportTicketDto, UpdateSupportTicketDto } from './dto/support-ticket.dto';

@Injectable()
export class SupportService {
  constructor(
    @InjectRepository(SupportTicket)
    private supportTicketRepository: Repository<SupportTicket>
  ) {}

  async createTicket(createTicketDto: CreateSupportTicketDto): Promise<SupportTicket> {
    const ticket = this.supportTicketRepository.create({
      ...createTicketDto,
      priority: createTicketDto.priority || 'low',
    });
    return await this.supportTicketRepository.save(ticket);
  }

  async findAllTickets(): Promise<SupportTicket[]> {
    return await this.supportTicketRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findTicketById(id: number): Promise<SupportTicket> {
    const ticket = await this.supportTicketRepository.findOne({ where: { id } });
    if (!ticket) {
      throw new NotFoundException('Support ticket not found');
    }
    return ticket;
  }

  async updateTicket(id: number, updateTicketDto: UpdateSupportTicketDto): Promise<SupportTicket> {
    await this.supportTicketRepository.update(id, updateTicketDto);
    return await this.findTicketById(id);
  }

  async deleteTicket(id: number): Promise<void> {
    const result = await this.supportTicketRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Support ticket not found');
    }
  }

  async getTicketsByStatus(status: string): Promise<SupportTicket[]> {
    return await this.supportTicketRepository.find({
      where: { status },
      order: { createdAt: 'DESC' },
    });
  }
}
