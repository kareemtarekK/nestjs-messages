import { Injectable } from '@nestjs/common';
import { MessagesRepository } from './messages.repository';

@Injectable()
export class MessagesServices {
  //   messageRepo: MessagesRepository;
  constructor(public messageRepo: MessagesRepository) {
    // this.messageRepo = new MessagesRepository();
    // this.messageRepo = messageRepo;
  }

  findAll() {
    return this.messageRepo.listMessages();
  }

  findOne(id: string) {
    return this.messageRepo.getMessage(id);
  }

  create(content: string) {
    return this.messageRepo.createMessage(content);
  }
}
