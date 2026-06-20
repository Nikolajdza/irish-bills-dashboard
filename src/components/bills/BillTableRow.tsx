import StarIcon from '@mui/icons-material/Star'
import StarBorderIcon from '@mui/icons-material/StarBorder'
import { Box, IconButton, TableCell, TableRow, Tooltip, Typography } from '@mui/material'
import type { MouseEvent } from 'react'
import { selectIsFavourite, useFavouritesStore } from '../../store/favouritesStore'
import type { Bill, BillType } from '../../types/legislation'

const BILL_TYPE_BADGE: Record<BillType, { bg: string; color: string }> = {
  Public: { bg: '#E6F7EE', color: '#0F6E45' },
  Private: { bg: '#EEEEF6', color: '#4A4A7A' },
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

  const badge = BILL_TYPE_BADGE[bill.billType]

  return (
    <TableRow hover onClick={() => onClick(bill)} sx={{ cursor: 'pointer' }}>
      <TableCell sx={{ width: 120 }}>
        <Typography
          variant="body2"
          sx={{
            fontFamily: '"Roboto Mono", monospace',
            fontWeight: 500,
            fontSize: '0.8rem',
            color: 'primary.dark',
            letterSpacing: '0.02em',
          }}
        >
          {bill.billNumber}
        </Typography>
      </TableCell>

      <TableCell sx={{ width: 110 }}>
        <Box
          component="span"
          sx={{
            display: 'inline-block',
            bgcolor: badge.bg,
            color: badge.color,
            fontWeight: 600,
            fontSize: '0.7rem',
            letterSpacing: '0.04em',
            px: 1,
            py: 0.3,
            borderRadius: '4px',
            lineHeight: 1.6,
          }}
        >
          {bill.billType}
        </Box>
      </TableCell>

      <TableCell sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>{bill.status}</TableCell>

      <TableCell sx={{ color: 'text.primary', fontSize: '0.875rem' }}>{bill.sponsor}</TableCell>

      {showFavourite && (
        <TableCell padding="none" align="center" sx={{ width: 48 }}>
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
              sx={{
                color: isFavourite ? '#F59E0B' : 'action.disabled',
                transition: 'color 0.15s, transform 0.15s',
                '&:hover': {
                  color: isFavourite ? '#D97706' : 'text.secondary',
                  transform: 'scale(1.15)',
                },
              }}
            >
              {isFavourite ? <StarIcon fontSize="small" /> : <StarBorderIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        </TableCell>
      )}
    </TableRow>
  )
}
