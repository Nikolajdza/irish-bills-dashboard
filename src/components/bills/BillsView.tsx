import { Box } from '@mui/material'
import { useState } from 'react'
import { useBills } from '../../hooks/useBills'
import type { Bill } from '../../types/legislation'
import { BillDetailModal } from './BillDetailModal'
import { BillTypeFilter } from './BillTypeFilter'
import { BillsTable } from './BillsTable'

export function BillsView() {
  const {
    bills,
    page,
    pageSize,
    totalCount,
    scanComplete,
    billType,
    loading,
    error,
    setPage,
    setPageSize,
    setBillType,
  } = useBills()

  const [selectedBill, setSelectedBill] = useState<Bill | null>(null)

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
        scanComplete={scanComplete}
        loading={loading}
        error={error}
        showFavourite
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        onRowClick={setSelectedBill}
      />

      <BillDetailModal
        key={selectedBill?.id}
        bill={selectedBill}
        open={selectedBill !== null}
        onClose={() => setSelectedBill(null)}
      />
    </Box>
  )
}
