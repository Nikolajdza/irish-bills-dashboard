import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BillTypeFilter } from './BillTypeFilter'

describe('BillTypeFilter', () => {
  it('shows "All types" when value is null', () => {
    render(<BillTypeFilter value={null} onChange={vi.fn()} />)
    expect(screen.getByRole('combobox')).toHaveTextContent('All types')
  })

  it('calls onChange with null when "All types" is selected', async () => {
    const onChange = vi.fn()
    render(<BillTypeFilter value="Public" onChange={onChange} />)

    await userEvent.click(screen.getByRole('combobox'))
    await userEvent.click(screen.getByRole('option', { name: 'All types' }))

    expect(onChange).toHaveBeenCalledWith(null)
  })

  it('calls onChange with "Private" when Private is selected', async () => {
    const onChange = vi.fn()
    render(<BillTypeFilter value={null} onChange={onChange} />)

    await userEvent.click(screen.getByRole('combobox'))
    await userEvent.click(screen.getByRole('option', { name: 'Private' }))

    expect(onChange).toHaveBeenCalledWith('Private')
  })

  it('disables the select when disabled prop is true', () => {
    render(<BillTypeFilter value={null} onChange={vi.fn()} disabled />)
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-disabled', 'true')
  })
})
