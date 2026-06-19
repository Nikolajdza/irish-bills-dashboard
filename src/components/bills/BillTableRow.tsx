import StarIcon from '@mui/icons-material/Star'
import StarBorderIcon from '@mui/icons-material/StarBorder'
import { Chip, IconButton, TableCell, TableRow, Tooltip } from '@mui/material'
import type { MouseEvent } from 'react'
import { selectIsFavourite, useFavouritesStore } from '../../store/favouritesStore'
import type { Bill, BillType } from '../../types/legislation'

const BILL_TYPE_CHIP_COLOR: Record<BillType, 'success' | 'default'> = {
  Public: 'success',
  Private: 'default',
}

interface BillTableRowProps {
  bill: Bill
  showFavourite: boolean
  onClick: (bill: Bill) => void
}

/**
 * Subscribes to its own favourite status only — re-renders independently
 * of other rows when the favourite state changes.
 */
export function BillTableRow({ bill, showFavourite, onClick }: BillTableRowProps) {
  const isFavourite = useFavouritesStore(selectIsFavourite(bill.id))
  const toggleFavourite = useFavouritesStore((state) => state.toggleFavourite)

  const handleFavouriteClick = (event: MouseEvent) => {
    event.stopPropagation()
    toggleFavourite(bill)
  }

  return (
    <TableRow hover onClick={() => onClick(bill)} sx={{ cursor: 'pointer' }}>
      <TableCell sx={{ fontWeight: 500 }}>{bill.billNumber}</TableCell>
      <TableCell>
        <Chip
          label={bill.billType}
          color={BILL_TYPE_CHIP_COLOR[bill.billType]}
          variant="outlined"
          size="small"
        />
      </TableCell>
      <TableCell>{bill.status}</TableCell>
      <TableCell>{bill.sponsor}</TableCell>
      {showFavourite && (
        <TableCell padding="none" align="center">
          <Tooltip title={isFavourite ? 'Remove from favourites' : 'Add to favourites'}>
            <IconButton
              size="small"
              aria-label={
                isFavourite
                  ? `Remove ${bill.billNumber} from favourites`
                  : `Add ${bill.billNumber} to favourites`
              }
              aria-pressed={isFavourite}
              onClick={handleFavouriteClick}
              sx={{ color: isFavourite ? 'warning.main' : 'action.disabled' }}
            >
              {isFavourite ? <StarIcon fontSize="small" /> : <StarBorderIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        </TableCell>
      )}
    </TableRow>
  )
}
