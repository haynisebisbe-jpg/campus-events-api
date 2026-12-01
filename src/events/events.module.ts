
import { Module } from '@nestjs/common';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { EventPolicyGuard } from './guards/event-policy.guard';

@Module({
  controllers: [EventsController],
  providers: [
    EventsService,
    EventPolicyGuard,
  ],
  exports: [EventsService, EventPolicyGuard],
})
export class EventsModule {}
