# Backend Architecture

AeroMind Intelligence uses a modular monolith architecture.

## Main layers

- core: configuration, security, logging and exceptions
- api: versioned HTTP API endpoints
- db: database engine, sessions and shared ORM utilities
- models: shared ORM model registry
- schemas: shared validation contracts
- domains: airline business capabilities
- services: application-level orchestration
- ai: LangChain, LangGraph, agents, tools and RAG
- ml: feature engineering, training, inference and evaluation
- integrations: Azure and external system integrations
- tasks: asynchronous background jobs
- utils: reusable technical utilities

## Domain boundaries

Each domain owns its business rules and should expose functionality through services or explicit interfaces.

Cross-domain operations should not directly manipulate another domain's internal implementation.

## Security principles

- Tenant context is established by authenticated backend logic.
- All business queries must be tenant-scoped.
- Authorization is enforced in application services.
- AI tools must use the same authorized service interfaces.
- Operational changes require explicit approval where applicable.

## Database principles

- PostgreSQL is the primary transactional database.
- SQLAlchemy 2 is the ORM.
- Alembic manages schema migrations.
- UTC is used for timestamps.
- Numeric/Decimal types are used for financial amounts.
- UUIDs are used for entity identifiers.

## AI principles

- LangGraph coordinates agent workflows.
- LLMs do not receive unrestricted database access.
- Business data is retrieved through authorized tools.
- AI responses should distinguish facts, predictions and recommendations.
