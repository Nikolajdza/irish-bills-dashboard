import { CssBaseline, ThemeProvider } from '@mui/material'
import { BillsPage } from './components/bills/BillsPage'
import { AppShell } from './components/layout/AppShell'
import { theme } from './theme/theme'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppShell>
        <BillsPage />
      </AppShell>
    </ThemeProvider>
  )
}

export default App
