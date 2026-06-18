import { Box } from '@mui/material'
import { useBills } from '../../hooks/useBills'
import { BillTypeFilter } from './BillTypeFilter'
import { BillsTable } from './BillsTable'

export function BillsView() {
  const {
    bills,
    page,
    pageSize,
    totalCount,
    hasMore,
    billType,
    loading,
    error,
    setPage,
    setPageSize,
    setBillType,
  } = useBills()

  return (
    <Box>
      <Box sx={{ mb: 2 }}>
        <BillTypeFilter value={billType} onChange={setBillType} disabled={loading} />
      </Box>

      <BillsTable
        bills={bills}
        page={page}
        pageSize={pageSize}
        totalCount={totalCount}
        hasMore={hasMore}
        isFiltered={billType !== null}
        loading={loading}
        error={error}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
    </Box>
  )
}
