import { FormControl, InputLabel, MenuItem, Select } from '@mui/material'
import type { SelectChangeEvent } from '@mui/material'
import type { BillType } from '../../types/legislation'

const BILL_TYPE_OPTIONS: Array<{ value: BillType | 'all'; label: string }> = [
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
  const handleChange = (event: SelectChangeEvent) => {
    const nextValue = event.target.value
    onChange(nextValue === 'all' ? null : (nextValue as BillType))
  }

  return (
    <FormControl size="small" sx={{ minWidth: 180 }}>
      <InputLabel id="bill-type-filter-label">Bill type</InputLabel>
      <Select
        labelId="bill-type-filter-label"
        id="bill-type-filter"
        value={value ?? 'all'}
        label="Bill type"
        onChange={handleChange}
        disabled={disabled}
      >
        {BILL_TYPE_OPTIONS.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}
