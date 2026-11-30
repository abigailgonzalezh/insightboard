# Sales Data Model

## Overview

InsightBoard processes business sales data at the individual order-line level.

Each SalesRecord represents a single product line within a sales order. Multiple records may share the same orderId, but each record must have a unique id.

## Data Dictionary

| Field     | Type   | Description                           |
| --------- | ------ | ------------------------------------- |
| id        | string | Unique sales record identifier        |
| orderId   | string | Sales order identifier                |
| date      | string | Transaction date in YYYY-MM-DD format |
| product   | string | Product name                          |
| category  | string | Product category                      |
| region    | string | Business region                       |
| quantity  | number | Number of units sold                  |
| unitPrice | number | Selling price per unit                |
| unitCost  | number | Product cost per unit                 |

## Business Rules

- Record identifiers must be unique within a dataset.
- Multiple sales records may belong to the same order.
- Records belonging to the same order should share the same transaction date and region.
- Dates must be valid calendar dates.
- Text fields must not be empty.
- Quantities must be positive integers.
- Prices and costs must be finite, non-negative numbers.
- Monetary inputs support a maximum of two decimal places.
- Selling below product cost is permitted.
- Each dataset uses a single currency.
- Returns and refunds are outside the initial MVP scope.

## Dataset Metadata

Each dataset includes metadata describing its identifier, name, source, currency, and import timestamp.

Supported sources:

- Sample data
- CSV import

Supported currencies:

- USD
- MXN
- EUR

## Derived Metrics

Revenue, gross profit, gross margin, average order value, total orders, and units sold are calculated from the original sales records.

Derived metrics are not stored directly in individual sales records.

Total orders are calculated using unique order identifiers.

Gross margin is undefined when revenue is zero.

Average order value is undefined when no orders exist.

Undefined metrics are represented as null.

## Filtering Conventions

Date ranges are inclusive.

A null date boundary indicates an unrestricted range.

An empty category or region selection includes all available values.

An empty search string applies no text filter.

## Monetary Precision

Monetary inputs are represented using numbers in major currency units.

Analytics calculations will normalize valid monetary amounts to minor currency units before aggregation to reduce floating-point precision errors.

## Validation

TypeScript provides compile-time type checking but does not guarantee runtime data validity.

External datasets will require runtime schema validation before being accepted by the application.

## MVP Limitations

- No multi-currency conversion.
- No refunds or cancellations.
- No tax calculations.
- No shipping or operational expense calculations.
- No accounting-grade financial guarantees.
