import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiQuery } from '@nestjs/swagger';
import { SupportService } from './support.service';
import { CreateSupportTicketDto, UpdateSupportTicketDto } from './dto/support-ticket.dto';

@ApiTags('support')
@Controller('support')
export class SupportController {
  constructor(private readonly supportService: SupportService) {}

  @Post('tickets')
  @ApiOperation({ 
    summary: 'Create support ticket',
    description: 'Create a new support ticket for admin assistance'
  })
  @ApiBody({ type: CreateSupportTicketDto })
  @ApiResponse({ 
    status: 201, 
    description: 'Support ticket created successfully'
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Bad request - invalid input data'
  })
  async createTicket(@Body() createTicketDto: CreateSupportTicketDto) {
    return await this.supportService.createTicket(createTicketDto);
  }

  @Get('tickets')
  @ApiOperation({ 
    summary: 'Get all support tickets',
    description: 'Retrieve all support tickets with optional status filtering'
  })
  @ApiQuery({ 
    name: 'status', 
    required: false, 
    description: 'Filter tickets by status',
    enum: ['open', 'in_progress', 'resolved', 'closed']
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Support tickets retrieved successfully'
  })
  async findAllTickets(@Query('status') status?: string) {
    if (status) {
      return await this.supportService.getTicketsByStatus(status);
    }
    return await this.supportService.findAllTickets();
  }

  @Get('tickets/:id')
  @ApiOperation({ 
    summary: 'Get support ticket by ID',
    description: 'Retrieve a specific support ticket by its ID'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Support ticket retrieved successfully'
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Support ticket not found'
  })
  async findTicketById(@Param('id') id: string) {
    return await this.supportService.findTicketById(+id);
  }

  @Patch('tickets/:id')
  @ApiOperation({ 
    summary: 'Update support ticket',
    description: 'Update a support ticket (admin response, status, assignment)'
  })
  @ApiBody({ type: UpdateSupportTicketDto })
  @ApiResponse({ 
    status: 200, 
    description: 'Support ticket updated successfully'
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Support ticket not found'
  })
  async updateTicket(@Param('id') id: string, @Body() updateTicketDto: UpdateSupportTicketDto) {
    return await this.supportService.updateTicket(+id, updateTicketDto);
  }

  @Delete('tickets/:id')
  @ApiOperation({ 
    summary: 'Delete support ticket',
    description: 'Delete a support ticket permanently'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Support ticket deleted successfully'
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Support ticket not found'
  })
  async deleteTicket(@Param('id') id: string) {
    return await this.supportService.deleteTicket(+id);
  }

  @Get('contact')
  @ApiOperation({ 
    summary: 'Get support contact information',
    description: 'Retrieve support contact details for admin assistance'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Support contact information retrieved successfully'
  })
  async getSupportContact(): Promise<{ message: string; contactInfo: any }> {
    return {
      message: 'Support contact information',
      contactInfo: {
        email: 'support@bagim.az',
        phone: '+994 XX XXX XX XX',
        hours: 'Monday - Friday, 9:00 AM - 6:00 PM',
        address: 'Baku, Azerbaijan',
      },
    };
  }
}
