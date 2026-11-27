import { RouterProvider } from 'react-router/dom'

import { ThemeProvider } from '@/app/providers'
import { router } from '@/app/router'

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}

export default App
