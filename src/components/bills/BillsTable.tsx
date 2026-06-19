import {
  Alert,
  Box,
  CircularProgress,
  MenuItem,
  Pagination,
  Paper,
  Select,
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
        <Table size="small">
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
              <TableRow>
                <TableCell colSpan={colSpan} align="center" sx={{ py: 6 }}>
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : bills.length === 0 ? (
              <TableRow>
                <TableCell colSpan={colSpan} align="center" sx={{ py: 4 }}>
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
            sx={{ fontSize: '0.875rem' }}
          >
            {ROWS_PER_PAGE_OPTIONS.map((n) => (
              <MenuItem key={n} value={n}>
                {n}
              </MenuItem>
            ))}
          </Select>

          {totalCount > 0 && (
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
        />
      </Box>
    </Paper>
  )
}
