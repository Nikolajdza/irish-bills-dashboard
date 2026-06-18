import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchAllBillsByType, fetchLegislationPage } from '../api/legislation'
import type { Bill, BillType } from '../types/legislation'

const DEFAULT_PAGE_SIZE = 10

interface UseBillsResult {
  bills: Bill[]
  page: number
  pageSize: number
  totalCount: number
  billType: BillType | null
  loading: boolean
  error: string | null
  setPage: (page: number) => void
  setPageSize: (pageSize: number) => void
  setBillType: (billType: BillType | null) => void
  refetch: () => void
}

export function useBills(): UseBillsResult {
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [billType, setBillTypeState] = useState<BillType | null>(null)

  // Unfiltered server-paginated state
  const [serverBills, setServerBills] = useState<Bill[]>([])
  const [serverTotal, setServerTotal] = useState(0)

  // Filtered client-side cache — loaded once per selected billType
  const [filteredCache, setFilteredCache] = useState<Bill[] | null>(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  // Track which billType is currently cached so we know when to refetch
  const cachedBillType = useRef<BillType | null>(null)

  const setBillType = useCallback((next: BillType | null) => {
    setBillTypeState(next)
    setPage(0)
  }, [])

  const refetch = useCallback(() => {
    setFilteredCache(null)
    cachedBillType.current = null
    setReloadKey((k) => k + 1)
  }, [])

  // Server-paginated load (no filter active)
  useEffect(() => {
    if (billType !== null) return

    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)

      try {
        const result = await fetchLegislationPage(page, pageSize)

        if (!cancelled) {
          setServerBills(result.bills)
          setServerTotal(result.totalCount)
        }
      } catch (err) {
        if (!cancelled) {
          setServerBills([])
          setError(err instanceof Error ? err.message : 'Failed to load bills')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [billType, page, pageSize, reloadKey])

  // Filtered load — fetch all bills of this type once, cache client-side
  useEffect(() => {
    if (billType === null) return
    if (billType === cachedBillType.current && filteredCache !== null) return

    let cancelled = false

    async function loadFiltered() {
      setLoading(true)
      setError(null)
      setFilteredCache(null)

      try {
        const all = await fetchAllBillsByType(billType as BillType)

        if (!cancelled) {
          setFilteredCache(all)
          cachedBillType.current = billType
        }
      } catch (err) {
        if (!cancelled) {
          setFilteredCache([])
          setError(err instanceof Error ? err.message : 'Failed to load bills')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void loadFiltered()

    return () => {
      cancelled = true
    }
  }, [billType, filteredCache, reloadKey])

  const isFiltered = billType !== null

  const displayBills = isFiltered
    ? (filteredCache ?? []).slice(page * pageSize, page * pageSize + pageSize)
    : serverBills

  const totalCount = isFiltered ? (filteredCache?.length ?? 0) : serverTotal

  return {
    bills: displayBills,
    page,
    pageSize,
    totalCount,
    billType,
    loading,
    error,
    setPage,
    setPageSize,
    setBillType,
    refetch,
  }
}
