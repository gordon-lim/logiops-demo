# LogiOps Demo

A logistics operations dashboard built with React, TypeScript, and Vite.

## Overview

LogiOps is an internal operations platform for managing shipments, warehouse inventory, route planning, deliveries, and customer support. This dashboard provides a unified view of logistics operations across multiple facilities and carriers.

## Features

- **Shipments** — Track shipments, view details, and monitor delivery status
- **Warehouse** — Monitor warehouse capacity, utilization, and inventory across regions
- **Route Planning** — Plan and optimize delivery routes with real-time adjustments
- **Delivery Management** — Manage last-mile deliveries and driver assignments
- **Admin Settings** — Configure feature flags, delivery priorities, and display preferences
- **Customer Support** — Manage support tickets and customer inquiries

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
cd logiops-demo
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── app/           # App shell and top-level pages
├── components/    # Shared UI components
├── config/        # Configuration, feature flags, constants
├── features/      # Feature modules (shipments, warehouse, routing, etc.)
│   ├── admin/
│   ├── delivery/
│   ├── routing/
│   ├── shipments/
│   ├── support/
│   └── warehouse/
├── legacy/        # Legacy components retained for backward compatibility
├── lib/           # Utilities, hooks, and helpers
└── routes/        # Route definitions
```

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **React Router** for client-side routing
- **ESLint** for linting
# logiops-demo
