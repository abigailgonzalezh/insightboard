/**
 * Represents an inclusive date range.
 * A null boundary indicates an unrestricted value.
 */
export interface DateRange {
  startDate: string | null
  endDate: string | null
}

/**
 * Represents the available global sales filters.
 *
 * An empty selection means all available values.
 */
export interface DashboardFilters {
  dateRange: DateRange
  regions: string[]
  categories: string[]
  search: string
}
