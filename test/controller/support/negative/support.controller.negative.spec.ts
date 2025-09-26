import { Test, TestingModule } from '@nestjs/testing';
import { SupportController } from '../../../../src/modules/support/support.controller';
import { SupportService } from '../../../../src/modules/support/support.service';
import { CreateSupportTicketDto, UpdateSupportTicketDto } from '../../../../src/modules/support/dto/support-ticket.dto';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('SupportController - Negative Test Cases', () => {
  let controller: SupportController;
  let service: SupportService;

  const mockSupportService = {
    createTicket: jest.fn(),
    findAllTickets: jest.fn(),
    findTicketById: jest.fn(),
    updateTicket: jest.fn(),
    deleteTicket: jest.fn(),
    getTicketsByStatus: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SupportController],
      providers: [
        {
          provide: SupportService,
          useValue: mockSupportService,
        },
      ],
    }).compile();

    controller = module.get<SupportController>(SupportController);
    service = module.get<SupportService>(SupportService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /support/tickets - Negative Scenarios', () => {
    it('should throw BadRequestException for invalid email format', async () => {
      // Arrange
      const createTicketDto: CreateSupportTicketDto = {
        email: 'invalid-email',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
        priority: 'medium',
      };

      mockSupportService.createTicket.mockRejectedValue(new BadRequestException('Invalid email format'));

      // Act & Assert
      await expect(controller.createTicket(createTicketDto)).rejects.toThrow(BadRequestException);
      await expect(controller.createTicket(createTicketDto)).rejects.toThrow('Invalid email format');
      expect(service.createTicket).toHaveBeenCalledWith(createTicketDto);
    });

    it('should throw BadRequestException for empty subject', async () => {
      // Arrange
      const createTicketDto: CreateSupportTicketDto = {
        email: 'user@example.com',
        subject: '',
        message: 'I am unable to login to the admin portal. Getting error message...',
        priority: 'medium',
      };

      mockSupportService.createTicket.mockRejectedValue(new BadRequestException('Subject is required'));

      // Act & Assert
      await expect(controller.createTicket(createTicketDto)).rejects.toThrow(BadRequestException);
      await expect(controller.createTicket(createTicketDto)).rejects.toThrow('Subject is required');
      expect(service.createTicket).toHaveBeenCalledWith(createTicketDto);
    });

    it('should throw BadRequestException for message too short', async () => {
      // Arrange
      const createTicketDto: CreateSupportTicketDto = {
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'Help', // Too short
        priority: 'medium',
      };

      mockSupportService.createTicket.mockRejectedValue(new BadRequestException('Message must be at least 10 characters long'));

      // Act & Assert
      await expect(controller.createTicket(createTicketDto)).rejects.toThrow(BadRequestException);
      await expect(controller.createTicket(createTicketDto)).rejects.toThrow('Message must be at least 10 characters long');
      expect(service.createTicket).toHaveBeenCalledWith(createTicketDto);
    });

    it('should throw BadRequestException for invalid priority', async () => {
      // Arrange
      const createTicketDto: CreateSupportTicketDto = {
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
        priority: 'invalid-priority' as any,
      };

      mockSupportService.createTicket.mockRejectedValue(new BadRequestException('Invalid priority level'));

      // Act & Assert
      await expect(controller.createTicket(createTicketDto)).rejects.toThrow(BadRequestException);
      await expect(controller.createTicket(createTicketDto)).rejects.toThrow('Invalid priority level');
      expect(service.createTicket).toHaveBeenCalledWith(createTicketDto);
    });
  });

  describe('GET /support/tickets/:id - Negative Scenarios', () => {
    it('should throw NotFoundException for non-existent ticket ID', async () => {
      // Arrange
      const ticketId = '999';
      mockSupportService.findTicketById.mockRejectedValue(new NotFoundException('Support ticket not found'));

      // Act & Assert
      await expect(controller.findTicketById(ticketId)).rejects.toThrow(NotFoundException);
      await expect(controller.findTicketById(ticketId)).rejects.toThrow('Support ticket not found');
      expect(service.findTicketById).toHaveBeenCalledWith(999);
    });

    it('should throw BadRequestException for invalid ticket ID format', async () => {
      // Arrange
      const ticketId = 'invalid-id';
      mockSupportService.findTicketById.mockRejectedValue(new BadRequestException('Invalid ticket ID format'));

      // Act & Assert
      await expect(controller.findTicketById(ticketId)).rejects.toThrow(BadRequestException);
      await expect(controller.findTicketById(ticketId)).rejects.toThrow('Invalid ticket ID format');
    });
  });

  describe('PATCH /support/tickets/:id - Negative Scenarios', () => {
    it('should throw NotFoundException for non-existent ticket ID', async () => {
      // Arrange
      const ticketId = '999';
      const updateTicketDto: UpdateSupportTicketDto = {
        status: 'in_progress',
        adminResponse: 'We are working on your issue',
      };

      mockSupportService.updateTicket.mockRejectedValue(new NotFoundException('Support ticket not found'));

      // Act & Assert
      await expect(controller.updateTicket(ticketId, updateTicketDto)).rejects.toThrow(NotFoundException);
      await expect(controller.updateTicket(ticketId, updateTicketDto)).rejects.toThrow('Support ticket not found');
      expect(service.updateTicket).toHaveBeenCalledWith(999, updateTicketDto);
    });

    it('should throw BadRequestException for invalid status', async () => {
      // Arrange
      const ticketId = '1';
      const updateTicketDto: UpdateSupportTicketDto = {
        status: 'invalid-status' as any,
        adminResponse: 'We are working on your issue',
      };

      mockSupportService.updateTicket.mockRejectedValue(new BadRequestException('Invalid status value'));

      // Act & Assert
      await expect(controller.updateTicket(ticketId, updateTicketDto)).rejects.toThrow(BadRequestException);
      await expect(controller.updateTicket(ticketId, updateTicketDto)).rejects.toThrow('Invalid status value');
      expect(service.updateTicket).toHaveBeenCalledWith(1, updateTicketDto);
    });

    it('should throw BadRequestException for invalid assigned email', async () => {
      // Arrange
      const ticketId = '1';
      const updateTicketDto: UpdateSupportTicketDto = {
        status: 'in_progress',
        assignedTo: 'invalid-email',
      };

      mockSupportService.updateTicket.mockRejectedValue(new BadRequestException('Invalid assigned email format'));

      // Act & Assert
      await expect(controller.updateTicket(ticketId, updateTicketDto)).rejects.toThrow(BadRequestException);
      await expect(controller.updateTicket(ticketId, updateTicketDto)).rejects.toThrow('Invalid assigned email format');
      expect(service.updateTicket).toHaveBeenCalledWith(1, updateTicketDto);
    });
  });

  describe('DELETE /support/tickets/:id - Negative Scenarios', () => {
    it('should throw NotFoundException for non-existent ticket ID', async () => {
      // Arrange
      const ticketId = '999';
      mockSupportService.deleteTicket.mockRejectedValue(new NotFoundException('Support ticket not found'));

      // Act & Assert
      await expect(controller.deleteTicket(ticketId)).rejects.toThrow(NotFoundException);
      await expect(controller.deleteTicket(ticketId)).rejects.toThrow('Support ticket not found');
      expect(service.deleteTicket).toHaveBeenCalledWith(999);
    });

    it('should throw BadRequestException for invalid ticket ID format', async () => {
      // Arrange
      const ticketId = 'invalid-id';
      mockSupportService.deleteTicket.mockRejectedValue(new BadRequestException('Invalid ticket ID format'));

      // Act & Assert
      await expect(controller.deleteTicket(ticketId)).rejects.toThrow(BadRequestException);
      await expect(controller.deleteTicket(ticketId)).rejects.toThrow('Invalid ticket ID format');
    });
  });

  describe('GET /support/tickets with status filter - Negative Scenarios', () => {
    it('should throw BadRequestException for invalid status filter', async () => {
      // Arrange
      const invalidStatus = 'invalid-status';
      mockSupportService.getTicketsByStatus.mockRejectedValue(new BadRequestException('Invalid status filter'));

      // Act & Assert
      await expect(controller.findAllTickets(invalidStatus)).rejects.toThrow(BadRequestException);
      await expect(controller.findAllTickets(invalidStatus)).rejects.toThrow('Invalid status filter');
      expect(service.getTicketsByStatus).toHaveBeenCalledWith(invalidStatus);
    });
  });
});
