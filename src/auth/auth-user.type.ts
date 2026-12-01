import type { Role } from './enums/role.enum.js';

export interface AuthUser {
  id: number;
  email: string;
  roles: Role[];
}
