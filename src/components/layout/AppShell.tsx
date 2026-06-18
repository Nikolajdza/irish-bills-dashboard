import { Box, Container, Typography } from '@mui/material'
import type { ReactNode } from 'react'

interface AppShellProps {
  children?: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1">
            Oireachtas Bills
          </Typography>
        </Box>
        {children}
      </Container>
    </Box>
  )
}
