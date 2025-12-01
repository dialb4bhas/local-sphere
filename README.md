# Home Business Marketplace

Map-first local home-business marketplace built with modern serverless architecture.

## Architecture

- **Backend**: Node.js 18+, TypeScript, AWS Lambda, DynamoDB
- **Infrastructure**: AWS CDK (TypeScript)
- **Frontend**: Next.js (App Router), React, TypeScript, MapLibre GL JS
- **Auth**: AWS Cognito
- **Notifications**: AWS Pinpoint
- **Geospatial**: H3 spatial indexing
- **API**: OpenAPI v3 specification (see `openapi.yaml`)

## Packages

- `packages/infra` - CDK infrastructure definitions
- `packages/backend-listings` - Business listings API
- `packages/backend-devices` - Device and location management
- `packages/backend-notifications` - Push notifications via Pinpoint
- `packages/web-frontend` - Next.js web application
- `packages/shared` - Shared types, utilities, and schemas

## Development

```bash
# Install dependencies
pnpm install

# Run tests
pnpm test

# Build all packages
pnpm build

# Start development
pnpm dev

# Run mock servers for API testing
cd packages/backend-listings && pnpm mock-server
cd packages/backend-devices && pnpm mock-server
```

## API Documentation

See `openapi.yaml` for complete API specification. Mock servers implement all endpoints with schema validation.

## Workflow

1. Each package is independently testable and deployable
2. Shared types and utilities in `packages/shared`
3. Contract-first API development with OpenAPI v3
4. TDD approach with failing tests initially