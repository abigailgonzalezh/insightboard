# ADR 0003: Responsive Application Layout and Theme Management

## Status

Accepted

## Context

InsightBoard requires a consistent application layout across multiple business capabilities, supporting desktop and mobile devices, accessible navigation, and configurable appearance preferences.

## Decision

Implement a reusable application layout composed of Sidebar, Header, MobileSidebar, and Outlet components.

Centralize navigation metadata to ensure consistency across desktop navigation, mobile navigation, and breadcrumbs.

Use React Context for theme management and local component state for sidebar visibility.

Support light, dark, and system appearance modes. Persist theme preferences using localStorage and detect operating system preferences using matchMedia.

Use shadcn/ui Sheet and DropdownMenu components for accessible mobile navigation and theme selection.

## Alternatives Considered

- Using a global state management library for all UI state.
- Implementing independent navigation components for desktop and mobile.
- Using a prebuilt dashboard template.
- Supporting only a single color theme.

## Benefits

- Reusable and maintainable layout components.
- Consistent navigation across screen sizes.
- Persistent appearance preferences.
- Reduced unnecessary global state.
- Accessible interactive components.
- Clear separation of responsibilities.

## Trade-offs

- Additional layout components require coordination.
- Theme persistence depends on browser storage availability.
- Client-side theme initialization may cause a brief visual flash during initial loading.
- Responsive behavior requires testing across multiple screen sizes.

## Consequences

New application pages will be rendered within the shared AppLayout.

Navigation metadata will be maintained in a centralized configuration module.

Theme-aware components must use semantic design tokens rather than hardcoded colors whenever possible.
