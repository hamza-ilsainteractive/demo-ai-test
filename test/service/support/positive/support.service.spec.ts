import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SupportService } from '../../../../src/modules/support/support.service';
import { SupportTicket } from '../../../../src/modules/support/entities/support-ticket.entity';
import { CreateSupportTicketDto, UpdateSupportTicketDto } from '../../../../src/modules/support/dto/support-ticket.dto';

describe('SupportService - Positive Test Cases', () => {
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

  describe('createTicket - Positive Scenarios', () => {
    it('should successfully create a support ticket with all fields', async () => {
      // Arrange
      const createTicketDto: CreateSupportTicketDto = {
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
        priority: 'high',
      };

      const mockTicket: SupportTicket = {
        id: 1,
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
        status: 'open',
        priority: 'high',
        adminResponse: null,
        assignedTo: null,
        createdAt: new Date('2024-01-15T10:30:00Z'),
        updatedAt: new Date('2024-01-15T10:30:00Z'),
      };

      mockSupportTicketRepository.create.mockReturnValue(mockTicket);
      mockSupportTicketRepository.save.mockResolvedValue(mockTicket);

      // Act
      const result = await service.createTicket(createTicketDto);

      // Assert
      expect(result).toEqual(mockTicket);
      expect(supportTicketRepository.create).toHaveBeenCalledWith({
        ...createTicketDto,
        priority: 'high',
      });
      expect(supportTicketRepository.save).toHaveBeenCalledWith(mockTicket);
      expect(result.id).toBe(1);
      expect(result.email).toBe('user@example.com');
      expect(result.subject).toBe('Login issues with admin portal');
      expect(result.status).toBe('open');
      expect(result.priority).toBe('high');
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

      mockSupportTicketRepository.create.mockReturnValue(mockTicket);
      mockSupportTicketRepository.save.mockResolvedValue(mockTicket);

      // Act
      const result = await service.createTicket(createTicketDto);

      // Assert
      expect(result).toEqual(mockTicket);
      expect(supportTicketRepository.create).toHaveBeenCalledWith({
        ...createTicketDto,
        priority: 'low',
      });
      expect(supportTicketRepository.save).toHaveBeenCalledWith(mockTicket);
      expect(result.priority).toBe('low');
    });
  });

  describe('findAllTickets - Positive Scenarios', () => {
    it('should successfully return all support tickets ordered by creation date', async () => {
      // Arrange
      const mockTickets: SupportTicket[] = [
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

      mockSupportTicketRepository.find.mockResolvedValue(mockTickets);

      // Act
      const result = await service.findAllTickets();

      // Assert
      expect(result).toEqual(mockTickets);
      expect(supportTicketRepository.find).toHaveBeenCalledWith({
        order: { createdAt: 'DESC' },
      });
      expect(result).toHaveLength(2);
    });
  });

  describe('findTicketById - Positive Scenarios', () => {
    it('should successfully return support ticket by ID', async () => {
      // Arrange
      const ticketId = 1;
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

      mockSupportTicketRepository.findOne.mockResolvedValue(mockTicket);

      // Act
      const result = await service.findTicketById(ticketId);

      // Assert
      expect(result).toEqual(mockTicket);
      expect(supportTicketRepository.findOne).toHaveBeenCalledWith({ where: { id: ticketId } });
      expect(result.id).toBe(1);
      expect(result.email).toBe('user@example.com');
    });
  });

  describe('updateTicket - Positive Scenarios', () => {
    it('should successfully update support ticket', async () => {
      // Arrange
      const ticketId = 1;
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

      mockSupportTicketRepository.update.mockResolvedValue({ affected: 1 });
      mockSupportTicketRepository.findOne.mockResolvedValue(mockUpdatedTicket);

      // Act
      const result = await service.updateTicket(ticketId, updateTicketDto);

      // Assert
      expect(result).toEqual(mockUpdatedTicket);
      expect(supportTicketRepository.update).toHaveBeenCalledWith(ticketId, updateTicketDto);
      expect(supportTicketRepository.findOne).toHaveBeenCalledWith({ where: { id: ticketId } });
      expect(result.status).toBe('in_progress');
      expect(result.adminResponse).toBe('We are working on your issue');
      expect(result.assignedTo).toBe('admin@bagim.az');
    });

    it('should successfully update only specific fields', async () => {
      // Arrange
      const ticketId = 1;
      const updateTicketDto: UpdateSupportTicketDto = {
        status: 'resolved',
      };

      const mockUpdatedTicket: SupportTicket = {
        id: 1,
        email: 'user@example.com',
        subject: 'Login issues with admin portal',
        message: 'I am unable to login to the admin portal. Getting error message...',
        status: 'resolved',
        priority: 'medium',
        adminResponse: null,
        assignedTo: null,
        createdAt: new Date('2024-01-15T10:30:00Z'),
        updatedAt: new Date('2024-01-15T11:00:00Z'),
      };

      mockSupportTicketRepository.update.mockResolvedValue({ affected: 1 });
      mockSupportTicketRepository.findOne.mockResolvedValue(mockUpdatedTicket);

      // Act
      const result = await service.updateTicket(ticketId, updateTicketDto);

      // Assert
      expect(result).toEqual(mockUpdatedTicket);
      expect(supportTicketRepository.update).toHaveBeenCalledWith(ticketId, updateTicketDto);
      expect(result.status).toBe('resolved');
    });
  });

  describe('deleteTicket - Positive Scenarios', () => {
    it('should successfully delete support ticket', async () => {
      // Arrange
      const ticketId = 1;
      mockSupportTicketRepository.delete.mockResolvedValue({ affected: 1 });

      // Act
      const result = await service.deleteTicket(ticketId);

      // Assert
      expect(result).toBeUndefined();
      expect(supportTicketRepository.delete).toHaveBeenCalledWith(ticketId);
    });
  });

  describe('getTicketsByStatus - Positive Scenarios', () => {
    it('should successfully return tickets filtered by status', async () => {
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

      mockSupportTicketRepository.find.mockResolvedValue(mockTickets);

      // Act
      const result = await service.getTicketsByStatus(status);

      // Assert
      expect(result).toEqual(mockTickets);
      expect(supportTicketRepository.find).toHaveBeenCalledWith({
        where: { status },
        order: { createdAt: 'DESC' },
      });
      expect(result).toHaveLength(1);
      expect(result[0].status).toBe('open');
    });

    it('should successfully return tickets filtered by in_progress status', async () => {
      // Arrange
      const status = 'in_progress';
      const mockTickets: SupportTicket[] = [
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

      mockSupportTicketRepository.find.mockResolvedValue(mockTickets);

      // Act
      const result = await service.getTicketsByStatus(status);

      // Assert
      expect(result).toEqual(mockTickets);
      expect(supportTicketRepository.find).toHaveBeenCalledWith({
        where: { status },
        order: { createdAt: 'DESC' },
      });
      expect(result[0].status).toBe('in_progress');
    });
  });
});
