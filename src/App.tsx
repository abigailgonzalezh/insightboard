import { ArrowRight, ChartNoAxesCombined, Database, ShieldCheck } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <Card className="w-full max-w-md shadow-sm">
        <CardHeader>
          <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ChartNoAxesCombined className="size-6" />
          </div>

          <Badge variant="secondary" className="w-fit">
            Development preview
          </Badge>

          <CardTitle className="text-3xl font-bold tracking-tight">InsightBoard</CardTitle>

          <CardDescription>Turn data into decisions.</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-sm text-muted-foreground">
            A modern business intelligence platform for exploring, visualizing, and understanding
            your data.
          </p>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <ChartNoAxesCombined className="size-5 text-primary" />
              <span>Interactive data visualization</span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <Database className="size-5 text-primary" />
              <span>Powerful data exploration</span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <ShieldCheck className="size-5 text-primary" />
              <span>Reliable and scalable architecture</span>
            </div>
          </div>
        </CardContent>

        <CardFooter>
          <Button className="w-full" disabled>
            Get started
            <ArrowRight className="size-4" />
          </Button>
        </CardFooter>
      </Card>
    </main>
  )
}

export default App
