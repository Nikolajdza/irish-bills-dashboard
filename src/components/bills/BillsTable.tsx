import {
  Alert,
  Box,
  MenuItem,
  Pagination,
  Paper,
  Select,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import type { Bill } from '../../types/legislation'
import { BillTableRow } from './BillTableRow'

const ROWS_PER_PAGE_OPTIONS = [5, 10, 25]

interface BillsTableProps {
  bills: Bill[]
  page: number
  pageSize: number
  totalCount: number
  scanComplete: boolean
  loading: boolean
  error: string | null
  showFavourite?: boolean
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
  onRowClick: (bill: Bill) => void
}

function SkeletonRows({ count, showFavourite }: { count: number; showFavourite: boolean }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <TableRow key={i}>
          <TableCell>
            <Skeleton variant="text" width={72} height={20} />
          </TableCell>
          <TableCell>
            <Skeleton variant="rounded" width={58} height={22} sx={{ borderRadius: '11px' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" width={96} height={20} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" width="80%" height={20} />
          </TableCell>
          {showFavourite && (
            <TableCell>
              <Skeleton variant="circular" width={24} height={24} sx={{ mx: 'auto' }} />
            </TableCell>
          )}
        </TableRow>
      ))}
    </>
  )
}

export function BillsTable({
  bills,
  page,
  pageSize,
  totalCount,
  scanComplete,
  loading,
  error,
  showFavourite = false,
  onPageChange,
  onPageSizeChange,
  onRowClick,
}: BillsTableProps) {
  const colSpan = showFavourite ? 5 : 4

  // page+2 keeps "next" active while total is still unknown
  const knownPages = totalCount > 0 ? Math.ceil(totalCount / pageSize) : 1
  const pageCount = scanComplete ? knownPages : Math.max(knownPages, page + 2)

  const from = totalCount === 0 ? 0 : page * pageSize + 1
  const to = Math.min((page + 1) * pageSize, totalCount)

  return (
    <Paper>
      {error ? (
        <Box sx={{ p: 2 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      ) : null}

      <TableContainer>
        <Table size="small" sx={{ tableLayout: 'fixed' }}>
          <colgroup>
            <col style={{ width: 120 }} />
            <col style={{ width: 110 }} />
            <col style={{ width: 160 }} />
            <col />
            {showFavourite && <col style={{ width: 48 }} />}
          </colgroup>
          <TableHead>
            <TableRow>
              <TableCell>Bill number</TableCell>
              <TableCell>Bill type</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Sponsor</TableCell>
              {showFavourite && <TableCell sx={{ width: 48 }} />}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <SkeletonRows count={pageSize} showFavourite={showFavourite} />
            ) : bills.length === 0 ? (
              <TableRow>
                <TableCell colSpan={colSpan} align="center" sx={{ py: 6, color: 'text.disabled' }}>
                  No bills found.
                </TableCell>
              </TableRow>
            ) : (
              bills.map((bill) => (
                <BillTableRow
                  key={bill.id}
                  bill={bill}
                  showFavourite={showFavourite}
                  onClick={onRowClick}
                />
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 1,
          px: 2,
          py: 1.5,
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Typography variant="body2" color="text.secondary">
            Rows per page:
          </Typography>
          <Select
            size="small"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            disabled={loading}
            sx={{
              fontSize: '0.8125rem',
              '& .MuiSelect-select': { py: '4px', px: '10px' },
            }}
          >
            {ROWS_PER_PAGE_OPTIONS.map((n) => (
              <MenuItem key={n} value={n} sx={{ fontSize: '0.8125rem' }}>
                {n}
              </MenuItem>
            ))}
          </Select>

          {totalCount > 0 && !loading && (
            <Typography variant="body2" color="text.secondary">
              {from}–{to} of{' '}
              {scanComplete
                ? totalCount.toLocaleString()
                : `${totalCount.toLocaleString()}+ (scanning…)`}
            </Typography>
          )}
        </Box>

        <Pagination
          count={pageCount}
          page={page + 1}
          onChange={(_, p) => onPageChange(p - 1)}
          disabled={loading}
          siblingCount={1}
          boundaryCount={1}
          showFirstButton
          showLastButton={scanComplete}
          size="small"
          color="primary"
          sx={{
            '& .MuiPaginationItem-root': {
              borderRadius: '6px',
              fontWeight: 500,
              fontSize: '0.8125rem',
            },
            '& .MuiPaginationItem-root.Mui-selected': {
              fontWeight: 700,
            },
          }}
        />
      </Box>
    </Paper>
  )
}
