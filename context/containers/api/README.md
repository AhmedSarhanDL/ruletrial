# Container: API

## Responsibilities
- Handle HTTP requests and responses
- Provide REST API endpoints
- Manage business logic
- Coordinate between components

## Interfaces
- **REST API**: HTTP endpoints for client communication
- **Health Check**: `/health` endpoint for monitoring
- **Error Handling**: Standardized error response format

## Components
- **user-service**: User management operations
- **auth-service**: Authentication and authorization

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Validation**: Zod
- **Testing**: Jest
