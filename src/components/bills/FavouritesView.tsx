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

  return (
    <>
      <BillsTable
        bills={paginated}
        page={page}
        pageSize={pageSize}
        totalCount={favourites.length}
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
        bill={selectedBill}
        open={selectedBill !== null}
        onClose={() => setSelectedBill(null)}
      />
    </>
  )
}
