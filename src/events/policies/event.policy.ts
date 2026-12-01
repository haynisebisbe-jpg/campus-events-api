
import type { Event } from '../interfaces/event.interface.js';
import { ForbiddenException } from '@nestjs/common';

export type EventAction =
  | 'create'
  | 'read'
  | 'update'
  | 'delete'
  | 'publish';

export class EventPolicy {
  authorize(
    user: { id: number; roles: string[] },
    action: EventAction,
    event?: Event,
  ): void {
    if (user.roles.includes('admin')) {
      return;
    }

    if (action === 'read' && (!event || event.isPublished)) {
      return;
    }

    if (action === 'create' && user.roles.includes('organizer')) {
      return;
    }

    if (
      event &&
      action !== 'read' &&
      action !== 'create' &&
      user.roles.includes('organizer') &&
      'organizerId' in event &&
      event.organizerId === user.id
    ) {
      return;
    }

    throw new ForbiddenException(
      'You do not have permission to perform this action',
    );
  }
}
