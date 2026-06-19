import StarBorderIcon from '@mui/icons-material/StarBorder'
import { Box, Typography } from '@mui/material'
import { useState } from 'react'
import { selectFavouritesList, useFavouritesStore } from '../../store/favouritesStore'
import type { Bill } from '../../types/legislation'
import { BillDetailModal } from './BillDetailModal'
import { BillsTable } from './BillsTable'

const PAGE_SIZE = 10

export function FavouritesView() {
  const favourites = useFavouritesStore(selectFavouritesList)
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(PAGE_SIZE)
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null)

  const paginated = favourites.slice(page * pageSize, page * pageSize + pageSize)

  if (favourites.length === 0) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          py: 10,
          gap: 2,
          color: 'text.disabled',
        }}
      >
        <StarBorderIcon sx={{ fontSize: 48 }} />
        <Typography variant="body1">
          No favourites yet. Click the star on any bill to save it here.
        </Typography>
      </Box>
    )
  }

  return (
    <>
      <BillsTable
        bills={paginated}
        page={page}
        pageSize={pageSize}
        totalCount={favourites.length}
        scanComplete
        loading={false}
        error={null}
        showFavourite
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size)
          setPage(0)
        }}
        onRowClick={setSelectedBill}
      />

      <BillDetailModal
        key={selectedBill?.id}
        bill={selectedBill}
        open={selectedBill !== null}
        onClose={() => setSelectedBill(null)}
      />
    </>
  )
}
