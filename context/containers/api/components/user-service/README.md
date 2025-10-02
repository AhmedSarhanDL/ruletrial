# Component: User Service

## Responsibility
- Manage user data operations
- Handle user CRUD operations
- Validate user input
- Provide user business logic

## Public API
- `createUser(userData)` → User
- `getUser(id)` → User
- `updateUser(id, userData)` → User
- `deleteUser(id)` → boolean

## Example
```typescript
import { createUser, getUser } from './code/user-service';

const user = await createUser({
  email: 'user@example.com',
  name: 'John Doe'
});

const foundUser = await getUser(user.id);
```
