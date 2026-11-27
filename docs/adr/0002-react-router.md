# ADR 0002: Adopt React Router for Application Navigation

## Status

Accepted

## Context

InsightBoard requires client-side navigation between multiple application features while maintaining a shared application layout.

The application must support direct URL access, browser history, active navigation states, redirects, and unmatched routes.

## Decision

Adopt React Router in Data Mode using createBrowserRouter and RouterProvider.

Define application routes centrally and use nested routes with a shared application layout.

## Alternatives Considered

- Manual navigation using React state.
- React Router in Declarative Mode.
- Next.js file-based routing.
- TanStack Router.

## Benefits

- Centralized route configuration.
- Client-side navigation.
- Shared layouts through nested routes.
- Browser history integration.
- Support for future data loaders and route-level error handling.

## Trade-offs

- Additional application dependency.
- Requires SPA fallback configuration in production.
- Route definitions must be maintained as application features grow.

## Consequences

Application routes will be defined in the app/router.tsx module.

Feature modules will expose their page components through public entry points.

Unknown routes will render a dedicated NotFoundPage.
