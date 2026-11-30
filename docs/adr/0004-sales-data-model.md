# ADR 0004: Adopt a Line-Item Sales Data Model

## Status

Accepted

## Context

InsightBoard requires a consistent data model to support sales analytics, interactive dashboards, data exploration, filtering, and CSV imports.

A single sales order may contain multiple products. Business metrics must accurately distinguish order counts from individual product-line counts.

## Decision

Represent sales data using a flat collection of strongly typed SalesRecord objects.

Each record will contain a unique identifier, order identifier, transaction date, product information, geographic region, quantity, unit price, and unit cost.

Dataset-level metadata will describe the source and currency.

Derived business metrics will be calculated by the analytics engine rather than stored directly in sales records.

## Alternatives Considered

- Nested order objects containing product arrays.
- Fully normalized relational data structures.
- Precomputed analytics datasets.

## Benefits

- Simple CSV compatibility.
- Straightforward filtering and aggregation.
- Clear data contracts.
- Reduced duplication of derived metrics.
- Independent and testable analytics calculations.

## Trade-offs

- Order-level information may be duplicated across records.
- Unique order counts require explicit deduplication.
- Runtime validation is necessary for external data.
- Monetary calculations require precision considerations.

## Consequences

Shared sales, analytics, and filter types will be maintained under src/types.

The analytics engine will operate independently of React components.

External datasets must comply with documented business rules before being used for analytics.

The initial MVP will support a single currency per dataset and exclude refunds, tax calculations, and currency conversion.
