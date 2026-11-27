import {
  DollarSign,
  ShoppingCart,
  TrendingUp,
  Wallet,
  ChartNoAxesCombined,
  ChartPie,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const metrics = [
  {
    label: 'Total revenue',
    icon: DollarSign,
  },
  {
    label: 'Total orders',
    icon: ShoppingCart,
  },
  {
    label: 'Gross profit',
    icon: TrendingUp,
  },
  {
    label: 'Average order value',
    icon: Wallet,
  },
]

export function DashboardPreview() {
  return (
    <div className="space-y-6">
      <Badge variant="secondary">Development preview</Badge>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, icon: Icon }) => (
          <Card key={label}>
            <CardHeader className="flex flex-row items-center justify-between gap-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>

              <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
            </CardHeader>

            <CardContent>
              <p className="text-3xl font-bold">—</p>

              <p className="mt-2 text-xs text-muted-foreground">Awaiting sales data</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart placeholders */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue over time</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-lg border border-dashed bg-muted/30">
              <ChartNoAxesCombined className="size-10 text-muted-foreground/50" />

              <p className="text-sm text-muted-foreground">Revenue chart coming soon</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales by category</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-lg border border-dashed bg-muted/30">
              <ChartPie className="size-10 text-muted-foreground/50" />

              <p className="text-sm text-muted-foreground">Category chart coming soon</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transactions placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Recent transactions</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="rounded-lg border border-dashed p-10 text-center">
            <p className="text-sm text-muted-foreground">Transaction data will appear here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
