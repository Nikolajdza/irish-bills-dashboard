import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BillTypeFilter } from './BillTypeFilter'

describe('BillTypeFilter', () => {
  it('renders all three options as buttons', () => {
    render(<BillTypeFilter value={null} onChange={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'All types' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Public' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Private' })).toBeInTheDocument()
  })

  it('"All types" is selected when value is null', () => {
    render(<BillTypeFilter value={null} onChange={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'All types' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('"Public" is selected when value is "Public"', () => {
    render(<BillTypeFilter value="Public" onChange={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Public' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('calls onChange with null when "All types" is clicked', async () => {
    const onChange = vi.fn()
    render(<BillTypeFilter value="Public" onChange={onChange} />)
    await userEvent.click(screen.getByRole('button', { name: 'All types' }))
    expect(onChange).toHaveBeenCalledWith(null)
  })

  it('calls onChange with "Private" when Private is clicked', async () => {
    const onChange = vi.fn()
    render(<BillTypeFilter value={null} onChange={onChange} />)
    await userEvent.click(screen.getByRole('button', { name: 'Private' }))
    expect(onChange).toHaveBeenCalledWith('Private')
  })

  it('disables all buttons when disabled prop is true', () => {
    render(<BillTypeFilter value={null} onChange={vi.fn()} disabled />)
    const buttons = screen.getAllByRole('button')
    buttons.forEach((btn) => expect(btn).toBeDisabled())
  })
})
