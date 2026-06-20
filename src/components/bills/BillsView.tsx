import { Box, Typography } from '@mui/material'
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
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 1,
          mb: 2.5,
        }}
      >
        <BillTypeFilter value={billType} onChange={setBillType} disabled={loading} />
        {totalCount > 0 && (
          <Typography variant="body2" color="text.secondary">
            {totalCount.toLocaleString()}
            {!scanComplete && '+'}{' '}
            {billType ? `${billType.toLowerCase()} bill${totalCount !== 1 ? 's' : ''}` : 'bills'}
          </Typography>
        )}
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
