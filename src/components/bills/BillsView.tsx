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
    billType,
    loading,
    error,
    setPage,
    setPageSize,
    setBillType,
  } = useBills()

  const [selectedBill, setSelectedBill] = useState<Bill | null>(null)

  const handleRowClick = (bill: Bill) => {
    setSelectedBill(bill)
  }

  const handleModalClose = () => {
    setSelectedBill(null)
  }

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
        loading={loading}
        error={error}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        onRowClick={handleRowClick}
      />

      <BillDetailModal
        bill={selectedBill}
        open={selectedBill !== null}
        onClose={handleModalClose}
      />
    </Box>
  )
}
