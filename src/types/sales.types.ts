/**
 * Represents a single product line within a sales order.
 *
 * Multiple sales records may share the same orderId.
 * Each record must have a unique id.
 */
export interface SalesRecord {
  id: string
  orderId: string
  date: string
  product: string
  category: string
  region: string
  quantity: number
  unitPrice: number
  unitCost: number
}

/**
 * Defines the metadata associated with a sales dataset.
 */
export interface SalesDatasetMetadata {
  id: string
  name: string
  source: DatasetSource
  currency: CurrencyCode
  importedAt: string | null
}

/**
 * Supported dataset sources.
 */
export type DatasetSource = 'sample' | 'csv'

/**
 * Supported dataset currencies.
 */
export type CurrencyCode = 'USD' | 'MXN' | 'EUR'

/**
 * Represents a collection of sales records and its metadata.
 */
export interface SalesDataset {
  metadata: SalesDatasetMetadata
  records: SalesRecord[]
}
