# InsightBoard

**Turn data into decisions.**

InsightBoard is a modern business intelligence dashboard designed to help users explore, visualize, and analyze business data through an intuitive and interactive interface.

The project focuses on scalable frontend architecture, interactive analytics, accessibility, performance, and software engineering best practices.

## Project Status

🚧 Currently under active development.

The application foundation, navigation system, responsive layout, and theme management have been implemented. Data processing and analytics capabilities are under development.

## Screenshots

### Light Mode

![InsightBoard Light Mode](docs/screenshots/dashboard-light.png)

### Dark Mode

![InsightBoard Dark Mode](docs/screenshots/dashboard-dark.png)

### Mobile Experience

![InsightBoard Mobile](docs/screenshots/dashboard-mobile.png)

## Features

### Implemented

- Feature-based architecture.
- Responsive application layout.
- Collapsible desktop sidebar.
- Mobile navigation.
- Client-side routing with nested layouts.
- Light, dark, and system themes.
- Persistent theme preferences.
- Reusable UI components.
- Custom 404 page.
- ESLint and Prettier configuration.

### Planned

- Interactive sales analytics dashboard.
- Dynamic KPI calculations.
- Revenue and category visualizations.
- Advanced data filtering.
- Searchable and sortable data tables.
- CSV import and data validation.
- Customizable dashboards.
- Report export.
- Automated testing.

## Technology Stack

| Technology   | Purpose                       |
| ------------ | ----------------------------- |
| React        | User interface                |
| TypeScript   | Static typing                 |
| Vite         | Development and build tooling |
| Tailwind CSS | Styling                       |
| shadcn/ui    | Reusable UI components        |
| React Router | Client-side navigation        |
| Lucide React | Iconography                   |
| ESLint       | Code quality                  |
| Prettier     | Code formatting               |

## Architecture

InsightBoard follows a feature-based architecture with clear separation of concerns.

Application features encapsulate their own components, pages, hooks, types, and business logic when necessary.

Shared functionality is extracted into reusable modules to improve maintainability and reduce coupling.

## Getting Started

### Prerequisites

- Node.js compatible with the project's Vite version.
- npm.
- Git.

### Installation

1. Clone the repository.
2. Navigate to the project directory.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:5173`.

## Available Scripts

| Command              | Description                             |
| -------------------- | --------------------------------------- |
| npm run dev          | Start the development server            |
| npm run build        | Build the application for production    |
| npm run preview      | Preview the production build            |
| npm run lint         | Run ESLint                              |
| npm run lint:fix     | Automatically fix supported lint issues |
| npm run format       | Format source files                     |
| npm run format:check | Validate source formatting              |

## Architecture Decision Records

Technical decisions are documented in the `docs/adr` directory.

- [ADR 0001 — Feature-Based Architecture](docs/adr/0001-feature-based-architecture.md)
- [ADR 0002 — React Router](docs/adr/0002-react-router.md)
- [ADR 0003 — Application Layout and Theme Management](docs/adr/0003-application-layout-and-theme.md)

## Roadmap

- [x] Project initialization
- [x] Development tooling
- [x] Design system
- [x] Feature-based architecture
- [x] Application routing
- [x] Responsive layout
- [x] Theme management
- [ ] Sales data model
- [ ] Analytics engine
- [ ] Interactive charts
- [ ] Data explorer
- [ ] CSV import
- [ ] Advanced filtering
- [ ] Automated testing
- [ ] Production deployment

## Project Goals

- Demonstrate modern frontend development practices.
- Build a maintainable and scalable analytics application.
- Implement reliable and testable business logic.
- Explore performance optimization for data-intensive interfaces.
- Deliver an accessible and intuitive user experience.

---

Built with React and TypeScript.
