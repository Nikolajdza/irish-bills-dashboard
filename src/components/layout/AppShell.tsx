import { Box, Container, Typography } from '@mui/material'
import type { ReactNode } from 'react'

interface AppShellProps {
  children?: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box
        component="header"
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 2.5,
          px: 0,
          mb: 4,
          boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h4" component="h1" sx={{ color: 'inherit' }}>
            Oireachtas Bills
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ pb: 6 }}>
        {children}
      </Container>
    </Box>
  )
}
