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
import { BillTableRow } from './BillTableRow'

interface BillsTableProps {
  bills: Bill[]
  page: number
  pageSize: number
  totalCount: number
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
  loading,
  error,
  showFavourite = false,
  onPageChange,
  onPageSizeChange,
  onRowClick,
}: BillsTableProps) {
  const colSpan = showFavourite ? 5 : 4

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

      <TablePagination
        component="div"
        count={totalCount}
        page={page}
        onPageChange={(_, nextPage) => onPageChange(nextPage)}
        rowsPerPage={pageSize}
        onRowsPerPageChange={(event) => {
          onPageSizeChange(Number(event.target.value))
          onPageChange(0)
        }}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Paper>
  )
}
