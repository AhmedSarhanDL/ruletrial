// Shared User Type (Framework-agnostic)
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt?: Date;
}

export interface UserCreateRequest {
  email: string;
  name: string;
}

export interface UserUpdateRequest {
  email?: string;
  name?: string;
}