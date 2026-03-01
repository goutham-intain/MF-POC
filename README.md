# Micro Frontend POC

A proof of concept demonstrating Micro Frontend architecture using Module Federation in Webpack 5 with Material UI.

## What is This?

This project shows how to build a dashboard using Micro Frontends. Multiple independent applications work together to create a unified interface.

### Applications

| Application | Port | Description |
|-------------|------|-------------|
| Host | 3000 | Main application shell |
| Analytics Remote | 3001 | Charts and metrics dashboard |
| Users Remote | 3002 | User management system |
| Tickets Remote | 3003 | Support tickets management |

## How It Works

The host application dynamically loads remote components at runtime using Webpack Module Federation. Each remote application can be developed, tested, and deployed independently.

### Key Features

- Module Federation for dynamic component loading
- Shared React, React-DOM, and Material UI across all apps
- Error boundaries for graceful error handling
- Hot Module Replacement for development

## Screenshots

### Host Application - Main Dashboard
![Host Dashboard](docs/Screenshot%202026-03-02%20013926.png)

### Analytics Widget
![Analytics Dashboard](docs/Screenshot%202026-03-02%20013938.png)

### Users List
![Users Management](docs/Screenshot%202026-03-02%20013946.png)

### Tickets List
![Tickets Management](docs/Screenshot%202026-03-02%20013959.png)

## Getting Started

### Prerequisites

Node.js 16+ installed

### Installation

Install dependencies for all applications:

```bash
npm run install:all
```

Or install individually:

```bash
cd host && npm install
cd ../analytics-remote && npm install
cd ../users-remote && npm install
cd ../tickets-remote && npm install
```

### Running the Applications

Open 4 separate terminals and run:

**Terminal 1 - Analytics Remote (3001):**
```bash
cd analytics-remote
npm start
```

**Terminal 2 - Users Remote (3002):**
```bash
cd users-remote
npm start
```

**Terminal 3 - Tickets Remote (3003):**
```bash
cd tickets-remote
npm start
```

**Terminal 4 - Host (3000):**
```bash
cd host
npm start
```

Important: Start remotes first (3001, 3002, 3003), then the host (3000)

### Access

Open your browser at http://localhost:3000

Each remote can be accessed independently:
- http://localhost:3001 (Analytics)
- http://localhost:3002 (Users)
- http://localhost:3003 (Tickets)

## Architecture

```
Host (3000)
├── Consumes remotes via Module Federation
└── Displays remote components in tabs

Remotes (3001, 3002, 3003)
├── Expose components to host
├── Can be developed independently
└── Share dependencies with host
```

## Technologies

- React 18
- Webpack 5 (Module Federation)
- Material UI v5
- Recharts (Analytics)
- MUI X DataGrid (Users)
