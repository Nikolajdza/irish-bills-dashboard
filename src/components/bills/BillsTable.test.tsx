import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BillsTable } from './BillsTable'
import type { Bill } from '../../types/legislation'

function makeBill(id: string): Bill {
  return {
    id,
    billNumber: `${id}/2024`,
    billType: 'Public',
    status: 'Current',
    sponsor: 'Test Sponsor',
    shortTitleEn: 'Test Bill',
    shortTitleGa: '',
  }
}

const defaultProps = {
  bills: [],
  page: 0,
  pageSize: 10,
  totalCount: 0,
  scanComplete: true,
  loading: false,
  error: null,
  onPageChange: vi.fn(),
  onPageSizeChange: vi.fn(),
  onRowClick: vi.fn(),
}

describe('BillsTable', () => {
  it('shows skeleton rows while loading', () => {
    render(<BillsTable {...defaultProps} loading pageSize={10} />)
    // Skeleton renders placeholder cells — the table body should have rows
    // but no real bill data in them
    const rows = screen.getAllByRole('row')
    // header row + 10 skeleton rows
    expect(rows.length).toBe(11)
    expect(screen.queryByText('No bills found.')).not.toBeInTheDocument()
  })

  it('shows empty state when there are no bills', () => {
    render(<BillsTable {...defaultProps} />)
    expect(screen.getByText('No bills found.')).toBeInTheDocument()
  })

  it('renders a row for each bill', () => {
    const bills = [makeBill('1'), makeBill('2'), makeBill('3')]
    render(<BillsTable {...defaultProps} bills={bills} totalCount={3} />)
    expect(screen.getAllByRole('row').length).toBeGreaterThanOrEqual(bills.length)
  })

  it('shows scanning indicator while scan is in progress', () => {
    render(
      <BillsTable {...defaultProps} bills={[makeBill('1')]} totalCount={1} scanComplete={false} />,
    )
    expect(screen.getByText(/scanning/i)).toBeInTheDocument()
  })

  it('shows exact count when scan is complete', () => {
    render(<BillsTable {...defaultProps} bills={[makeBill('1')]} totalCount={28} scanComplete />)
    expect(screen.getByText(/1–10 of 28/)).toBeInTheDocument()
    expect(screen.queryByText(/scanning/i)).not.toBeInTheDocument()
  })

  it('hides the Last page button while scanning', () => {
    render(
      <BillsTable {...defaultProps} bills={[makeBill('1')]} totalCount={1} scanComplete={false} />,
    )
    expect(screen.queryByLabelText(/last page/i)).not.toBeInTheDocument()
  })

  it('shows the Last page button when scan is complete', () => {
    render(
      <BillsTable
        {...defaultProps}
        bills={Array.from({ length: 10 }, (_, i) => makeBill(String(i)))}
        totalCount={100}
        scanComplete
      />,
    )
    expect(screen.getByLabelText(/last page/i)).toBeInTheDocument()
  })

  it('calls onRowClick when a bill row is clicked', async () => {
    const bill = makeBill('1')
    const onRowClick = vi.fn()
    render(<BillsTable {...defaultProps} bills={[bill]} totalCount={1} onRowClick={onRowClick} />)

    const rows = screen.getAllByRole('row')
    const dataRow = rows.find((r) => within(r).queryByText('1/2024'))
    await userEvent.click(dataRow!)

    expect(onRowClick).toHaveBeenCalledWith(bill)
  })

  it('displays an error alert when error prop is set', () => {
    render(<BillsTable {...defaultProps} error="Something went wrong" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong')
  })
})
