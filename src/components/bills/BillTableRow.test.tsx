import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { useFavouritesStore } from '../../store/favouritesStore'
import type { Bill } from '../../types/legislation'
import { BillTableRow } from './BillTableRow'

const bill: Bill = {
  id: 'ie/bill/2024/1',
  billNumber: '1/2024',
  billType: 'Public',
  status: 'Current',
  sponsor: 'Test Sponsor',
  shortTitleEn: 'Finance Act',
  shortTitleGa: '',
}

beforeEach(() => {
  useFavouritesStore.setState({ favouriteIds: new Set(), favouritesList: [] })
})

describe('BillTableRow', () => {
  it('renders bill number, type chip, status and sponsor', () => {
    render(
      <table>
        <tbody>
          <BillTableRow bill={bill} showFavourite={false} onClick={() => {}} />
        </tbody>
      </table>,
    )
    expect(screen.getByText('1/2024')).toBeInTheDocument()
    expect(screen.getByText('Public')).toBeInTheDocument()
    expect(screen.getByText('Current')).toBeInTheDocument()
    expect(screen.getByText('Test Sponsor')).toBeInTheDocument()
  })

  it('calls onClick with the bill when the row is clicked', async () => {
    const onClick = vi.fn()
    render(
      <table>
        <tbody>
          <BillTableRow bill={bill} showFavourite={false} onClick={onClick} />
        </tbody>
      </table>,
    )
    await userEvent.click(screen.getByText('1/2024'))
    expect(onClick).toHaveBeenCalledWith(bill)
  })

  it('hides the favourite button when showFavourite is false', () => {
    render(
      <table>
        <tbody>
          <BillTableRow bill={bill} showFavourite={false} onClick={() => {}} />
        </tbody>
      </table>,
    )
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('shows an unfilled star when the bill is not a favourite', () => {
    render(
      <table>
        <tbody>
          <BillTableRow bill={bill} showFavourite onClick={() => {}} />
        </tbody>
      </table>,
    )
    const btn = screen.getByRole('button')
    expect(btn).toHaveAttribute('aria-pressed', 'false')
    expect(btn).toHaveAccessibleName(/add.*favourites/i)
  })

  it('shows a filled star and toggles favourite on click', async () => {
    render(
      <table>
        <tbody>
          <BillTableRow bill={bill} showFavourite onClick={() => {}} />
        </tbody>
      </table>,
    )
    const btn = screen.getByRole('button')
    await userEvent.click(btn)

    expect(btn).toHaveAttribute('aria-pressed', 'true')
    expect(btn).toHaveAccessibleName(/remove.*favourites/i)
    expect(useFavouritesStore.getState().favouriteIds.has(bill.id)).toBe(true)
  })
})
