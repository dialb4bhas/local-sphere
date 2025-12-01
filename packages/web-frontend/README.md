# Web Frontend

React application for the home business marketplace with map-based listing discovery and creation.

## Features

- **Interactive Map** - MapLibre GL JS with listing markers and clustering
- **Listing Creation** - Form-based listing creation with validation
- **Real-time Updates** - Dynamic map updates based on viewport bounds
- **Responsive Design** - Mobile-friendly interface

## Development

### Start Development Server

```bash
pnpm dev
```

### Run Tests

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e
```

### Build for Production

```bash
pnpm build
```

## Pages

- **/** - Home page with interactive map and listings
- **/create** - Create new listing form

## Components

- **Map** - MapLibre GL map with markers and bounds change detection
- **ListingForm** - Form component with validation for creating listings

## API Integration

- Uses mock server endpoints from backend-listings package
- Fetches listings based on map viewport bounds
- Creates new listings via POST API

## Testing

- **Unit Tests** - React Testing Library for component testing
- **E2E Tests** - Playwright for full user flow testing
- **Mocked APIs** - Tests run against mock server or mocked fetch

## Environment Variables

- `VITE_API_BASE_URL` - Backend API base URL (default: http://localhost:3001)

## Dependencies

- React 18 with TypeScript
- React Router for navigation
- MapLibre GL JS for mapping
- Vite for build tooling
- Vitest for unit testing
- Playwright for E2E testing