import { Box, Container, Typography } from '@mui/material'
import type { ReactNode } from 'react'

interface AppShellProps {
  children?: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Tricolor accent strip */}
      <Box sx={{ display: 'flex', height: 4 }}>
        <Box sx={{ flex: 1, bgcolor: 'primary.main' }} />
        <Box
          sx={{
            flex: 1,
            bgcolor: '#FFFFFF',
            borderTop: '1px solid rgba(0,0,0,0.08)',
            borderBottom: '1px solid rgba(0,0,0,0.08)',
          }}
        />
        <Box sx={{ flex: 1, bgcolor: 'secondary.main' }} />
      </Box>

      <Box
        component="header"
        sx={{
          background: 'linear-gradient(135deg, #0F6E45 0%, #169B62 60%, #1aad6e 100%)',
          color: 'white',
          py: 3,
          boxShadow: '0 4px 20px rgba(15, 110, 69, 0.35)',
          position: 'relative',
          overflow: 'hidden',
          '&::after': {
            content: '""',
            position: 'absolute',
            top: -40,
            right: -40,
            width: 220,
            height: 220,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.04)',
            pointerEvents: 'none',
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            bottom: -60,
            right: 120,
            width: 160,
            height: 160,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.03)',
            pointerEvents: 'none',
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          <Typography
            variant="h4"
            component="h1"
            sx={{ color: 'inherit', lineHeight: 1.15, letterSpacing: '-0.5px' }}
          >
            Oireachtas Bills
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255,255,255,0.70)',
              mt: 0.5,
              fontWeight: 400,
              letterSpacing: '0.02em',
            }}
          >
            Republic of Ireland · Legislative Database
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4, pb: 8 }}>
        {children}
      </Container>
    </Box>
  )
}
