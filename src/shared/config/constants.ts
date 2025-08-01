export const API_URL = 'http://localhost:4000/graphql';

export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  MODERATOR: 'moderator',
} as const;

export const STATUSES = {
  ACTIVE: 'active',
  BANNED: 'banned',
  PENDING: 'pending',
} as const;