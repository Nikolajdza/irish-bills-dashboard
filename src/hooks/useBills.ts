import { useCallback, useEffect, useState } from 'react'
import { fetchLegislationPage } from '../api/legislation'
import type { Bill, BillType } from '../types/legislation'

const DEFAULT_PAGE_SIZE = 10

interface UseBillsResult {
  bills: Bill[]
  page: number
  pageSize: number
  totalCount: number
  hasMore: boolean
  billType: BillType | null
  loading: boolean
  error: string | null
  setPage: (page: number) => void
  setPageSize: (pageSize: number) => void
  setBillType: (billType: BillType | null) => void
  refetch: () => void
}

export function useBills(): UseBillsResult {
  const [bills, setBills] = useState<Bill[]>([])
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [totalCount, setTotalCount] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [billType, setBillTypeState] = useState<BillType | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  const setBillType = useCallback((nextBillType: BillType | null) => {
    setBillTypeState(nextBillType)
    setPage(0)
  }, [])

  const refetch = useCallback(() => {
    setReloadKey((current) => current + 1)
  }, [])

  useEffect(() => {
    let cancelled = false

    async function loadBills() {
      setLoading(true)
      setError(null)

      try {
        const result = await fetchLegislationPage(page, pageSize, billType)

        if (!cancelled) {
          setBills(result.bills)
          setTotalCount(result.totalCount)
          setHasMore(result.hasMore)
        }
      } catch (loadError) {
        if (!cancelled) {
          setBills([])
          setError(loadError instanceof Error ? loadError.message : 'Failed to load bills')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadBills()

    return () => {
      cancelled = true
    }
  }, [page, pageSize, billType, reloadKey])

  return {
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
    refetch,
  }
}
