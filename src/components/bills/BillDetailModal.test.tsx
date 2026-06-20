import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BillDetailModal } from './BillDetailModal'
import type { Bill } from '../../types/legislation'

const bill: Bill = {
  id: 'ie/bill/2024/1',
  billNumber: '1/2024',
  billType: 'Public',
  status: 'Current',
  sponsor: 'Test Sponsor',
  shortTitleEn: 'Finance Act',
  shortTitleGa: 'Acht Airgeadais',
}

describe('BillDetailModal', () => {
  it('renders nothing when bill is null', () => {
    const { container } = render(<BillDetailModal bill={null} open={false} onClose={vi.fn()} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('shows the bill number in the title', () => {
    render(<BillDetailModal bill={bill} open onClose={vi.fn()} />)
    expect(screen.getByText(/1\/2024/)).toBeInTheDocument()
  })

  it('displays the English title on the first tab', () => {
    render(<BillDetailModal bill={bill} open onClose={vi.fn()} />)
    expect(screen.getByText('Finance Act')).toBeInTheDocument()
  })

  it('switches to the Irish title on the Gaeilge tab', async () => {
    render(<BillDetailModal bill={bill} open onClose={vi.fn()} />)
    await userEvent.click(screen.getByRole('tab', { name: 'Gaeilge' }))
    expect(screen.getByText('Acht Airgeadais')).toBeInTheDocument()
  })

  it('shows em dash when Irish title is empty', async () => {
    const billWithoutGa: Bill = { ...bill, shortTitleGa: '' }
    render(<BillDetailModal bill={billWithoutGa} open onClose={vi.fn()} />)
    await userEvent.click(screen.getByRole('tab', { name: 'Gaeilge' }))
    expect(screen.getByText('—')).toBeInTheDocument()
  })

  it('calls onClose when the close button is clicked', async () => {
    const onClose = vi.fn()
    render(<BillDetailModal bill={bill} open onClose={onClose} />)
    await userEvent.click(screen.getByLabelText('Close bill details'))
    expect(onClose).toHaveBeenCalledOnce()
  })
})
