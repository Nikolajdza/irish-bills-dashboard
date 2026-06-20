import { ToggleButton, ToggleButtonGroup } from '@mui/material'
import type { BillType } from '../../types/legislation'

const OPTIONS: Array<{ value: BillType | 'all'; label: string }> = [
  { value: 'all', label: 'All types' },
  { value: 'Public', label: 'Public' },
  { value: 'Private', label: 'Private' },
]

interface BillTypeFilterProps {
  value: BillType | null
  onChange: (billType: BillType | null) => void
  disabled?: boolean
}

export function BillTypeFilter({ value, onChange, disabled = false }: BillTypeFilterProps) {
  const handleChange = (_: React.MouseEvent, next: string | null) => {
    if (next === null) return
    onChange(next === 'all' ? null : (next as BillType))
  }

  return (
    <ToggleButtonGroup
      value={value ?? 'all'}
      exclusive
      onChange={handleChange}
      size="small"
      aria-label="Filter by bill type"
      sx={{
        '& .MuiToggleButton-root': {
          border: '1px solid rgba(0,0,0,0.14)',
          color: 'text.secondary',
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '0.8125rem',
          px: 2,
          py: 0.625,
          lineHeight: 1.5,
          '&.Mui-selected': {
            bgcolor: 'primary.main',
            color: '#fff',
            borderColor: 'primary.main',
            '&:hover': { bgcolor: 'primary.dark', borderColor: 'primary.dark' },
          },
          '&:hover': { bgcolor: 'rgba(22,155,98,0.06)' },
        },
      }}
    >
      {OPTIONS.map((opt) => (
        <ToggleButton key={opt.value} value={opt.value} disabled={disabled}>
          {opt.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}
