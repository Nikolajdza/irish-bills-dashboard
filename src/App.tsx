import { CssBaseline, ThemeProvider } from '@mui/material'
import { BillsView } from './components/bills/BillsView'
import { AppShell } from './components/layout/AppShell'
import { theme } from './theme/theme'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppShell>
        <BillsView />
      </AppShell>
    </ThemeProvider>
  )
}

export default App
