import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  NotFoundException,
} from '@nestjs/common';
import { CreateMessageDto } from './../dtos/create-message.dto';
import { MessagesServices } from './messages.services';

// @Injectable()
@Controller('messages')
export class MessagesController {
  //   messageService: MessagesServices;

  constructor(public messageService: MessagesServices) {
    // this.messageService = new MessagesServices();
    // this.messageService = messageService;
  }

  @Get()
  listMessages() {
    return this.messageService.findAll();
  }

  @Post()
  createMessage(@Body() body: CreateMessageDto) {
    return this.messageService.create(body.content);
  }

  @Get('/:id')
  async getMessage(@Param('id') id: string) {
    const message = await this.messageService.findOne(id);
    if (!message) throw new NotFoundException('message not found');
    return message;
  }
}
