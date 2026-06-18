import {
  Alert,
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from '@mui/material'
import type { Bill } from '../../types/legislation'

interface BillsTableProps {
  bills: Bill[]
  page: number
  pageSize: number
  totalCount: number
  hasMore: boolean
  isFiltered: boolean
  loading: boolean
  error: string | null
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
}

function getPaginationCount(
  page: number,
  pageSize: number,
  rowCount: number,
  totalCount: number,
  hasMore: boolean,
  isFiltered: boolean,
): number {
  if (!isFiltered) {
    return totalCount
  }

  if (hasMore) {
    return (page + 1) * pageSize + 1
  }

  return page * pageSize + rowCount
}

export function BillsTable({
  bills,
  page,
  pageSize,
  totalCount,
  hasMore,
  isFiltered,
  loading,
  error,
  onPageChange,
  onPageSizeChange,
}: BillsTableProps) {
  const paginationCount = getPaginationCount(
    page,
    pageSize,
    bills.length,
    totalCount,
    hasMore,
    isFiltered,
  )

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
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 6 }}>
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : bills.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                  No bills found.
                </TableCell>
              </TableRow>
            ) : (
              bills.map((bill) => (
                <TableRow key={bill.id} hover>
                  <TableCell>{bill.billNumber}</TableCell>
                  <TableCell>{bill.billType}</TableCell>
                  <TableCell>{bill.status}</TableCell>
                  <TableCell>{bill.sponsor}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={paginationCount}
        page={page}
        onPageChange={(_, nextPage) => onPageChange(nextPage)}
        rowsPerPage={pageSize}
        onRowsPerPageChange={(event) => {
          onPageSizeChange(Number(event.target.value))
          onPageChange(0)
        }}
        rowsPerPageOptions={[5, 10, 25]}
        labelDisplayedRows={({ from, to }) =>
          isFiltered ? `${from}–${to}` : `${from}–${to} of ${totalCount}`
        }
      />
    </Paper>
  )
}
