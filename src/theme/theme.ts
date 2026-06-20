import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: {
      main: '#169B62',
      dark: '#0F6E45',
      light: '#3DB87E',
    },
    secondary: {
      main: '#FF883E',
    },
    background: {
      default: '#F0F4F8',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.5px',
    },
    h6: {
      fontWeight: 600,
    },
    body2: {
      letterSpacing: '0.01em',
    },
  },
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
    '0 2px 6px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.05)',
    '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.05)',
    '0 6px 16px rgba(0,0,0,0.09), 0 2px 6px rgba(0,0,0,0.06)',
    '0 8px 24px rgba(0,0,0,0.10), 0 4px 8px rgba(0,0,0,0.06)',
    '0 10px 28px rgba(0,0,0,0.10)',
    '0 12px 32px rgba(0,0,0,0.11)',
    '0 14px 36px rgba(0,0,0,0.11)',
    '0 16px 40px rgba(0,0,0,0.12)',
    '0 18px 44px rgba(0,0,0,0.12)',
    '0 20px 48px rgba(0,0,0,0.13)',
    '0 22px 52px rgba(0,0,0,0.13)',
    '0 24px 56px rgba(0,0,0,0.14)',
    '0 26px 60px rgba(0,0,0,0.14)',
    '0 28px 64px rgba(0,0,0,0.14)',
    '0 30px 68px rgba(0,0,0,0.15)',
    '0 32px 72px rgba(0,0,0,0.15)',
    '0 34px 76px rgba(0,0,0,0.15)',
    '0 36px 80px rgba(0,0,0,0.16)',
    '0 38px 84px rgba(0,0,0,0.16)',
    '0 40px 88px rgba(0,0,0,0.16)',
    '0 42px 92px rgba(0,0,0,0.17)',
    '0 44px 96px rgba(0,0,0,0.17)',
    '0 46px 100px rgba(0,0,0,0.17)',
  ],
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(0,0,0,0.06)',
        },
        elevation1: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: '#F5F8F6',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 600,
          fontSize: '0.72rem',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: '#4A5568',
          borderBottom: '1px solid #E2EAE5',
        },
        body: {
          borderColor: '#EEF2EF',
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: 'background-color 0.12s ease',
          '&.MuiTableRow-hover:hover': {
            backgroundColor: '#F0FAF5',
          },
          '&:last-child td': {
            borderBottom: 0,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          height: 22,
          fontSize: '0.72rem',
          letterSpacing: '0.02em',
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          height: 3,
          borderRadius: '3px 3px 0 0',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          fontSize: '0.875rem',
          textTransform: 'none',
          letterSpacing: '0.01em',
          minHeight: 44,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 12,
          border: 'none',
          boxShadow: '0 20px 60px rgba(0,0,0,0.18), 0 8px 24px rgba(0,0,0,0.10)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#169B62',
          },
        },
        notchedOutline: {
          borderColor: 'rgba(0,0,0,0.16)',
        },
      },
    },
  },
})
