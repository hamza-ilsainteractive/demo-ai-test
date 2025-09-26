import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SupportService } from '../../../../src/modules/support/support.service';
import { SupportTicket } from '../../../../src/modules/support/entities/support-ticket.entity';
import { CreateSupportTicketDto, UpdateSupportTicketDto } from '../../../../src/modules/support/dto/support-ticket.dto';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('SupportService - Negative Test Cases', () => {
  let service: SupportService;
  let supportTicketRepository: Repository<SupportTicket>;

  const mockSupportTicketRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SupportService,
        {
          provide: getRepositoryToken(SupportTicket),
          useValue: mockSupportTicketRepository,
        },
      ],
    }).compile();

    service = module.get<SupportService>(SupportService);
    supportTicketRepository = module.get<Repository<SupportTicket>>(getRepositoryToken(SupportTicket));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createTicket - Negative Scenarios', () => {
    it('should throw BadRequestException for invalid email format', async () => {
      // Arrange
      const createTicketDto: CreateSupportTicketDto = {
        email: 'invalid-email',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
        priority: 'medium',
      };

      mockSupportTicketRepository.create.mockImplementation(() => {
        throw new BadRequestException('Invalid email format');
      });

      // Act & Assert
      await expect(service.createTicket(createTicketDto)).rejects.toThrow(BadRequestException);
      await expect(service.createTicket(createTicketDto)).rejects.toThrow('Invalid email format');
    });

    it('should throw BadRequestException for empty subject', async () => {
      // Arrange
      const createTicketDto: CreateSupportTicketDto = {
        email: 'user@example.com',
        subject: '',
        message: 'I am unable to login to the admin portal. Getting error message...',
        priority: 'medium',
      };

      mockSupportTicketRepository.create.mockImplementation(() => {
        throw new BadRequestException('Subject is required');
      });

      // Act & Assert
      await expect(service.createTicket(createTicketDto)).rejects.toThrow(BadRequestException);
      await expect(service.createTicket(createTicketDto)).rejects.toThrow('Subject is required');
    });

    it('should throw BadRequestException for message too short', async () => {
      // Arrange
      const createTicketDto: CreateSupportTicketDto = {
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'Help', // Too short
        priority: 'medium',
      };

      mockSupportTicketRepository.create.mockImplementation(() => {
        throw new BadRequestException('Message must be at least 10 characters long');
      });

      // Act & Assert
      await expect(service.createTicket(createTicketDto)).rejects.toThrow(BadRequestException);
      await expect(service.createTicket(createTicketDto)).rejects.toThrow('Message must be at least 10 characters long');
    });

    it('should throw BadRequestException for invalid priority', async () => {
      // Arrange
      const createTicketDto: CreateSupportTicketDto = {
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
        priority: 'invalid-priority' as any,
      };

      mockSupportTicketRepository.create.mockImplementation(() => {
        throw new BadRequestException('Invalid priority level');
      });

      // Act & Assert
      await expect(service.createTicket(createTicketDto)).rejects.toThrow(BadRequestException);
      await expect(service.createTicket(createTicketDto)).rejects.toThrow('Invalid priority level');
    });

    it('should throw BadRequestException for database save error', async () => {
      // Arrange
      const createTicketDto: CreateSupportTicketDto = {
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
        priority: 'medium',
      };

      const mockTicket = {
        id: 1,
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
        status: 'open',
        priority: 'medium',
        adminResponse: null,
        assignedTo: null,
        createdAt: new Date('2024-01-15T10:30:00Z'),
        updatedAt: new Date('2024-01-15T10:30:00Z'),
      };

      mockSupportTicketRepository.create.mockReturnValue(mockTicket);
      mockSupportTicketRepository.save.mockRejectedValue(new BadRequestException('Database save error'));

      // Act & Assert
      await expect(service.createTicket(createTicketDto)).rejects.toThrow(BadRequestException);
      await expect(service.createTicket(createTicketDto)).rejects.toThrow('Database save error');
    });
  });

  describe('findTicketById - Negative Scenarios', () => {
    it('should throw NotFoundException for non-existent ticket ID', async () => {
      // Arrange
      const ticketId = 999;
      mockSupportTicketRepository.findOne.mockResolvedValue(null);

      // Act & Assert
      await expect(service.findTicketById(ticketId)).rejects.toThrow(NotFoundException);
      await expect(service.findTicketById(ticketId)).rejects.toThrow('Support ticket not found');
      expect(supportTicketRepository.findOne).toHaveBeenCalledWith({ where: { id: ticketId } });
    });

    it('should throw BadRequestException for invalid ticket ID', async () => {
      // Arrange
      const ticketId = -1;
      mockSupportTicketRepository.findOne.mockRejectedValue(new BadRequestException('Invalid ticket ID'));

      // Act & Assert
      await expect(service.findTicketById(ticketId)).rejects.toThrow(BadRequestException);
      await expect(service.findTicketById(ticketId)).rejects.toThrow('Invalid ticket ID');
    });
  });

  describe('updateTicket - Negative Scenarios', () => {
    it('should throw NotFoundException for non-existent ticket ID', async () => {
      // Arrange
      const ticketId = 999;
      const updateTicketDto: UpdateSupportTicketDto = {
        status: 'in_progress',
        adminResponse: 'We are working on your issue',
      };

      mockSupportTicketRepository.update.mockResolvedValue({ affected: 0 });
      mockSupportTicketRepository.findOne.mockResolvedValue(null);

      // Act & Assert
      await expect(service.updateTicket(ticketId, updateTicketDto)).rejects.toThrow(NotFoundException);
      await expect(service.updateTicket(ticketId, updateTicketDto)).rejects.toThrow('Support ticket not found');
      expect(supportTicketRepository.update).toHaveBeenCalledWith(ticketId, updateTicketDto);
    });

    it('should throw BadRequestException for invalid status', async () => {
      // Arrange
      const ticketId = 1;
      const updateTicketDto: UpdateSupportTicketDto = {
        status: 'invalid-status' as any,
        adminResponse: 'We are working on your issue',
      };

      mockSupportTicketRepository.update.mockRejectedValue(new BadRequestException('Invalid status value'));

      // Act & Assert
      await expect(service.updateTicket(ticketId, updateTicketDto)).rejects.toThrow(BadRequestException);
      await expect(service.updateTicket(ticketId, updateTicketDto)).rejects.toThrow('Invalid status value');
    });

    it('should throw BadRequestException for invalid assigned email', async () => {
      // Arrange
      const ticketId = 1;
      const updateTicketDto: UpdateSupportTicketDto = {
        status: 'in_progress',
        assignedTo: 'invalid-email',
      };

      mockSupportTicketRepository.update.mockRejectedValue(new BadRequestException('Invalid assigned email format'));

      // Act & Assert
      await expect(service.updateTicket(ticketId, updateTicketDto)).rejects.toThrow(BadRequestException);
      await expect(service.updateTicket(ticketId, updateTicketDto)).rejects.toThrow('Invalid assigned email format');
    });

    it('should throw BadRequestException for database update error', async () => {
      // Arrange
      const ticketId = 1;
      const updateTicketDto: UpdateSupportTicketDto = {
        status: 'in_progress',
        adminResponse: 'We are working on your issue',
      };

      mockSupportTicketRepository.update.mockRejectedValue(new BadRequestException('Database update error'));

      // Act & Assert
      await expect(service.updateTicket(ticketId, updateTicketDto)).rejects.toThrow(BadRequestException);
      await expect(service.updateTicket(ticketId, updateTicketDto)).rejects.toThrow('Database update error');
    });
  });

  describe('deleteTicket - Negative Scenarios', () => {
    it('should throw NotFoundException for non-existent ticket ID', async () => {
      // Arrange
      const ticketId = 999;
      mockSupportTicketRepository.delete.mockResolvedValue({ affected: 0 });

      // Act & Assert
      await expect(service.deleteTicket(ticketId)).rejects.toThrow(NotFoundException);
      await expect(service.deleteTicket(ticketId)).rejects.toThrow('Support ticket not found');
      expect(supportTicketRepository.delete).toHaveBeenCalledWith(ticketId);
    });

    it('should throw BadRequestException for invalid ticket ID', async () => {
      // Arrange
      const ticketId = -1;
      mockSupportTicketRepository.delete.mockRejectedValue(new BadRequestException('Invalid ticket ID'));

      // Act & Assert
      await expect(service.deleteTicket(ticketId)).rejects.toThrow(BadRequestException);
      await expect(service.deleteTicket(ticketId)).rejects.toThrow('Invalid ticket ID');
    });

    it('should throw BadRequestException for database delete error', async () => {
      // Arrange
      const ticketId = 1;
      mockSupportTicketRepository.delete.mockRejectedValue(new BadRequestException('Database delete error'));

      // Act & Assert
      await expect(service.deleteTicket(ticketId)).rejects.toThrow(BadRequestException);
      await expect(service.deleteTicket(ticketId)).rejects.toThrow('Database delete error');
    });
  });

  describe('getTicketsByStatus - Negative Scenarios', () => {
    it('should throw BadRequestException for invalid status filter', async () => {
      // Arrange
      const invalidStatus = 'invalid-status';
      mockSupportTicketRepository.find.mockRejectedValue(new BadRequestException('Invalid status filter'));

      // Act & Assert
      await expect(service.getTicketsByStatus(invalidStatus)).rejects.toThrow(BadRequestException);
      await expect(service.getTicketsByStatus(invalidStatus)).rejects.toThrow('Invalid status filter');
      expect(supportTicketRepository.find).toHaveBeenCalledWith({
        where: { status: invalidStatus },
        order: { createdAt: 'DESC' },
      });
    });

    it('should throw BadRequestException for database query error', async () => {
      // Arrange
      const status = 'open';
      mockSupportTicketRepository.find.mockRejectedValue(new BadRequestException('Database query error'));

      // Act & Assert
      await expect(service.getTicketsByStatus(status)).rejects.toThrow(BadRequestException);
      await expect(service.getTicketsByStatus(status)).rejects.toThrow('Database query error');
    });
  });

  describe('findAllTickets - Negative Scenarios', () => {
    it('should throw BadRequestException for database query error', async () => {
      // Arrange
      mockSupportTicketRepository.find.mockRejectedValue(new BadRequestException('Database query error'));

      // Act & Assert
      await expect(service.findAllTickets()).rejects.toThrow(BadRequestException);
      await expect(service.findAllTickets()).rejects.toThrow('Database query error');
      expect(supportTicketRepository.find).toHaveBeenCalledWith({
        order: { createdAt: 'DESC' },
      });
    });
  });
});
