# Taboola Recommendation Widget

A client-side recommendation widget that fetches and displays content recommendations from the Taboola REST API. Built with TypeScript, HTML, CSS, and vanilla JavaScript (no frameworks).

## Features

- Fetches recommendations from Taboola API
- Displays recommendations in a responsive grid layout
- Supports different recommendation types (sponsored, organic)
- Handles missing images with placeholders
- Error handling for API failures
- Fully responsive design (desktop and mobile)

## Prerequisites

- Node.js (v16 or higher recommended)
- npm (comes with Node.js)

## Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Project

### Development Server

Start the development server:
```bash
npm run dev
```

Open your browser to `http://localhost:5173`

The development server includes a proxy configuration to handle API requests to the Taboola API.

**Note:** The Taboola API requires a USA VPN to get responses.

### Build for Production

Build the project for production:
```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Running Tests

### Run All Tests

Run all unit tests:
```bash
npm test
```

### Run Tests in Watch Mode

Run tests in watch mode (automatically re-runs on file changes):
```bash
npm test -- --watch
```

### Run Tests with UI

Open the Vitest UI for a visual test interface:
```bash
npm run test:ui
```

### Test Coverage

The test suite covers:
- API response transformation (handling empty/null responses, missing fields)
- Origin classification (known/unknown/empty origins)
- Rendering logic (missing images, error handling, empty states)
- Handler registry (retrieving handlers for different recommendation types)

All tests are located in the `src/` directory with `.test.ts` extensions.

## Project Structure

```
src/
├── api.ts              # API client for fetching recommendations
├── transform.ts        # Transforms API response to internal model
├── classify.ts         # Classifies recommendations by origin
├── render.ts           # Renders recommendations as HTML
├── main.ts             # Application entry point
├── types.ts            # TypeScript type definitions
├── styles.css          # Widget styles
└── handlers/           # Recommendation type handlers
    ├── handler.ts      # Handler interface
    ├── sponsored.handler.ts  # Sponsored recommendation handler
    └── index.ts        # Handler registry
```

## Commands Summary

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run unit tests
- `npm run test:ui` - Run tests with UI

## Browser Support

The widget is designed to work in modern browsers. For optimal performance, use:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Technical Details

- **Language:** TypeScript (compiles to JavaScript)
- **Build Tool:** Vite
- **Testing:** Vitest
- **DOM Environment:** happy-dom (for testing)
- **No Frameworks:** Pure TypeScript, HTML, CSS, and JavaScript
