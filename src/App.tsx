import { CssBaseline, ThemeProvider } from '@mui/material'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BillsPage } from './components/bills/BillsPage'
import { AppShell } from './components/layout/AppShell'
import { theme } from './theme/theme'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppShell>
          <BillsPage />
        </AppShell>
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export default App
