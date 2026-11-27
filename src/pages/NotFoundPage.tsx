import { ArrowLeft, FileQuestion } from 'lucide-react'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 flex size-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <FileQuestion className="size-10" aria-hidden="true" />
      </div>

      <p className="text-sm font-semibold text-primary">Error 404</p>

      <h1 className="mt-3 text-4xl font-bold tracking-tight">Page not found</h1>

      <p className="mt-4 max-w-md text-muted-foreground">
        The page you are looking for does not exist or may have been moved.
      </p>

      <Button className="mt-8" onClick={() => navigate('/dashboard', { replace: true })}>
        <ArrowLeft className="size-4" />
        Back to dashboard
      </Button>
    </section>
  )
}
