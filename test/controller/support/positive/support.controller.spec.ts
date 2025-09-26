import { Test, TestingModule } from '@nestjs/testing';
import { SupportController } from '../../../../src/modules/support/support.controller';
import { SupportService } from '../../../../src/modules/support/support.service';
import { CreateSupportTicketDto, UpdateSupportTicketDto } from '../../../../src/modules/support/dto/support-ticket.dto';
import { SupportTicket } from '../../../../src/modules/support/entities/support-ticket.entity';

describe('SupportController - Positive Test Cases', () => {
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

  describe('POST /support/tickets - Positive Scenarios', () => {
    it('should successfully create a support ticket', async () => {
      // Arrange
      const createTicketDto: CreateSupportTicketDto = {
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
        priority: 'medium',
      };

      const mockTicket: SupportTicket = {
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

      mockSupportService.createTicket.mockResolvedValue(mockTicket);

      // Act
      const result = await controller.createTicket(createTicketDto);

      // Assert
      expect(result).toEqual(mockTicket);
      expect(service.createTicket).toHaveBeenCalledWith(createTicketDto);
      expect(result.id).toBe(1);
      expect(result.email).toBe('user@example.com');
      expect(result.subject).toBe('Login issues with admin portal');
      expect(result.status).toBe('open');
      expect(result.priority).toBe('medium');
    });

    it('should successfully create a support ticket with default priority', async () => {
      // Arrange
      const createTicketDto: CreateSupportTicketDto = {
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
      };

      const mockTicket: SupportTicket = {
        id: 1,
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
        status: 'open',
        priority: 'low', // Default priority
        adminResponse: null,
        assignedTo: null,
        createdAt: new Date('2024-01-15T10:30:00Z'),
        updatedAt: new Date('2024-01-15T10:30:00Z'),
      };

      mockSupportService.createTicket.mockResolvedValue(mockTicket);

      // Act
      const result = await controller.createTicket(createTicketDto);

      // Assert
      expect(result).toEqual(mockTicket);
      expect(service.createTicket).toHaveBeenCalledWith(createTicketDto);
      expect(result.priority).toBe('low');
    });
  });

  describe('GET /support/tickets - Positive Scenarios', () => {
    it('should successfully get all support tickets', async () => {
      // Arrange
      const mockTickets: SupportTicket[] = [
        {
          id: 1,
          email: 'user1@example.com',
          subject: 'Login issues',
          message: 'Cannot login to admin portal',
          status: 'open',
          priority: 'medium',
          adminResponse: null,
          assignedTo: null,
          createdAt: new Date('2024-01-15T10:30:00Z'),
          updatedAt: new Date('2024-01-15T10:30:00Z'),
        },
        {
          id: 2,
          email: 'user2@example.com',
          subject: 'Password reset',
          message: 'Need to reset my password',
          status: 'in_progress',
          priority: 'high',
          adminResponse: 'Working on it',
          assignedTo: 'admin@bagim.az',
          createdAt: new Date('2024-01-14T09:15:00Z'),
          updatedAt: new Date('2024-01-15T11:00:00Z'),
        },
      ];

      mockSupportService.findAllTickets.mockResolvedValue(mockTickets);

      // Act
      const result = await controller.findAllTickets();

      // Assert
      expect(result).toEqual(mockTickets);
      expect(service.findAllTickets).toHaveBeenCalled();
      expect(result).toHaveLength(2);
      expect(result[0].id).toBe(1);
      expect(result[1].id).toBe(2);
    });

    it('should successfully get support tickets by status', async () => {
      // Arrange
      const status = 'open';
      const mockTickets: SupportTicket[] = [
        {
          id: 1,
          email: 'user1@example.com',
          subject: 'Login issues',
          message: 'Cannot login to admin portal',
          status: 'open',
          priority: 'medium',
          adminResponse: null,
          assignedTo: null,
          createdAt: new Date('2024-01-15T10:30:00Z'),
          updatedAt: new Date('2024-01-15T10:30:00Z'),
        },
      ];

      mockSupportService.getTicketsByStatus.mockResolvedValue(mockTickets);

      // Act
      const result = await controller.findAllTickets(status);

      // Assert
      expect(result).toEqual(mockTickets);
      expect(service.getTicketsByStatus).toHaveBeenCalledWith(status);
      expect(result).toHaveLength(1);
      expect(result[0].status).toBe('open');
    });
  });

  describe('GET /support/tickets/:id - Positive Scenarios', () => {
    it('should successfully get support ticket by ID', async () => {
      // Arrange
      const ticketId = '1';
      const mockTicket: SupportTicket = {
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

      mockSupportService.findTicketById.mockResolvedValue(mockTicket);

      // Act
      const result = await controller.findTicketById(ticketId);

      // Assert
      expect(result).toEqual(mockTicket);
      expect(service.findTicketById).toHaveBeenCalledWith(1);
      expect(result.id).toBe(1);
      expect(result.email).toBe('user@example.com');
    });
  });

  describe('PATCH /support/tickets/:id - Positive Scenarios', () => {
    it('should successfully update support ticket', async () => {
      // Arrange
      const ticketId = '1';
      const updateTicketDto: UpdateSupportTicketDto = {
        status: 'in_progress',
        adminResponse: 'We are working on your issue',
        assignedTo: 'admin@bagim.az',
      };

      const mockUpdatedTicket: SupportTicket = {
        id: 1,
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
        status: 'in_progress',
        priority: 'medium',
        adminResponse: 'We are working on your issue',
        assignedTo: 'admin@bagim.az',
        createdAt: new Date('2024-01-15T10:30:00Z'),
        updatedAt: new Date('2024-01-15T11:00:00Z'),
      };

      mockSupportService.updateTicket.mockResolvedValue(mockUpdatedTicket);

      // Act
      const result = await controller.updateTicket(ticketId, updateTicketDto);

      // Assert
      expect(result).toEqual(mockUpdatedTicket);
      expect(service.updateTicket).toHaveBeenCalledWith(1, updateTicketDto);
      expect(result.status).toBe('in_progress');
      expect(result.adminResponse).toBe('We are working on your issue');
      expect(result.assignedTo).toBe('admin@bagim.az');
    });
  });

  describe('DELETE /support/tickets/:id - Positive Scenarios', () => {
    it('should successfully delete support ticket', async () => {
      // Arrange
      const ticketId = '1';
      mockSupportService.deleteTicket.mockResolvedValue(undefined);

      // Act
      const result = await controller.deleteTicket(ticketId);

      // Assert
      expect(result).toBeUndefined();
      expect(service.deleteTicket).toHaveBeenCalledWith(1);
    });
  });

  describe('GET /support/contact - Positive Scenarios', () => {
    it('should successfully return support contact information', async () => {
      // Act
      const result = await controller.getSupportContact();

      // Assert
      expect(result).toEqual({
        message: 'Support contact information',
        contactInfo: {
          email: 'support@bagim.az',
          phone: '+994 XX XXX XX XX',
          hours: 'Monday - Friday, 9:00 AM - 6:00 PM',
          address: 'Baku, Azerbaijan',
        },
      });
      expect(result.message).toBe('Support contact information');
      expect(result.contactInfo.email).toBe('support@bagim.az');
      expect(result.contactInfo.phone).toBe('+994 XX XXX XX XX');
      expect(result.contactInfo.hours).toBe('Monday - Friday, 9:00 AM - 6:00 PM');
      expect(result.contactInfo.address).toBe('Baku, Azerbaijan');
    });
  });
});
