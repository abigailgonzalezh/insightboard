/**
 * Aggregated business metrics calculated from sales records.
 */
export interface SalesMetrics {
  totalRevenue: number
  totalOrders: number
  grossProfit: number
  grossMargin: number | null
  averageOrderValue: number | null
  unitsSold: number
}

/**
 * Represents an aggregated revenue value for a date.
 */
export interface RevenueDataPoint {
  date: string
  revenue: number
}

/**
 * Represents revenue aggregated by product category.
 */
export interface CategoryRevenue {
  category: string
  revenue: number
}

/**
 * Represents revenue aggregated by geographic region.
 */
export interface RegionRevenue {
  region: string
  revenue: number
}

/**
 * Represents the supported aggregation intervals.
 */
export type AggregationPeriod = 'day' | 'week' | 'month'
