# C1 — System Context

Last updated: 2024-12-19

## Stakeholders
- **Primary Users**: Application users
- **Secondary Users**: System administrators
- **Business Stakeholders**: Product owners

## External Systems
- **Database**: PostgreSQL
- **Authentication**: Auth0
- **Payment**: Stripe
- **Email**: SendGrid

## Goals
- Provide a scalable web application
- Ensure secure user authentication
- Enable real-time data updates

## Non-Goals
- Mobile app development
- Third-party integrations beyond core services

## Constraints
- Must use existing database schema
- Budget limitations on external services
- Compliance requirements

## Top Risks
- Data security breaches
- Performance bottlenecks
- Third-party service outages