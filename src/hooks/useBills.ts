import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchLegislationPage, scanForFilteredBills } from '../api/legislation'
import type { Bill, BillType } from '../types/legislation'

const DEFAULT_PAGE_SIZE = 10

interface FilterCache {
  bills: Bill[]
  nextApiSkip: number
  exhausted: boolean
}

interface UseBillsResult {
  bills: Bill[]
  page: number
  pageSize: number
  totalCount: number
  scanComplete: boolean
  billType: BillType | null
  loading: boolean
  error: string | null
  setPage: (page: number) => void
  setPageSize: (pageSize: number) => void
  setBillType: (billType: BillType | null) => void
}

export function useBills(): UseBillsResult {
  const [page, setPage] = useState(0)
  const [pageSize, setPageSizeState] = useState(DEFAULT_PAGE_SIZE)
  const [billType, setBillTypeState] = useState<BillType | null>(null)

  // Ref keeps the scan cursor stable across renders without triggering them.
  const filterCacheRef = useRef(new Map<BillType, FilterCache>())

  const [filteredState, setFilteredState] = useState({
    bills: [] as Bill[],
    totalCount: 0,
    scanComplete: false,
    loading: false,
    error: null as string | null,
  })

  const setBillType = useCallback((next: BillType | null) => {
    setBillTypeState(next)
    setPage(0)
  }, [])

  const setPageSize = useCallback((next: number) => {
    setPageSizeState(next)
    setPage(0)
  }, [])

  const pageQuery = useQuery({
    queryKey: ['legislation', 'page', page, pageSize],
    queryFn: () => fetchLegislationPage(page, pageSize),
    enabled: billType === null,
    placeholderData: keepPreviousData,
  })

  useEffect(() => {
    if (billType === null) return

    const needed = (page + 1) * pageSize
    const cache = filterCacheRef.current.get(billType)

    if (cache && (cache.bills.length >= needed || cache.exhausted)) {
      const slice = cache.bills.slice(page * pageSize, needed)
      setFilteredState({
        bills: slice,
        totalCount: cache.bills.length,
        scanComplete: cache.exhausted,
        loading: false,
        error: null,
      })
      return
    }

    let cancelled = false

    async function fetchMore() {
      setFilteredState((prev) => ({ ...prev, loading: true, error: null }))

      const existingCache = filterCacheRef.current.get(billType!) ?? {
        bills: [],
        nextApiSkip: 0,
        exhausted: false,
      }

      const needed = (page + 1) * pageSize
      const stillNeeded = Math.max(0, needed - existingCache.bills.length)

      try {
        const result = await scanForFilteredBills(billType!, existingCache.nextApiSkip, stillNeeded)

        if (cancelled) return

        const merged: FilterCache = {
          bills: [...existingCache.bills, ...result.bills],
          nextApiSkip: result.nextApiSkip,
          exhausted: result.exhausted,
        }

        filterCacheRef.current.set(billType!, merged)

        const slice = merged.bills.slice(page * pageSize, needed)
        setFilteredState({
          bills: slice,
          totalCount: merged.bills.length,
          scanComplete: merged.exhausted,
          loading: false,
          error: null,
        })
      } catch (err) {
        if (cancelled) return
        setFilteredState((prev) => ({
          ...prev,
          loading: false,
          error: err instanceof Error ? err.message : 'Failed to load filtered bills',
        }))
      }
    }

    void fetchMore()
    return () => {
      cancelled = true
    }
  }, [billType, page, pageSize])

  useEffect(() => {
    if (billType !== null) return
    setFilteredState({ bills: [], totalCount: 0, scanComplete: false, loading: false, error: null })
  }, [billType])

  if (billType === null) {
    return {
      bills: pageQuery.data?.bills ?? [],
      totalCount: pageQuery.data?.totalCount ?? 0,
      scanComplete: true,
      page,
      pageSize,
      billType,
      loading: pageQuery.isLoading || pageQuery.isFetching,
      error: pageQuery.error instanceof Error ? pageQuery.error.message : null,
      setPage,
      setPageSize,
      setBillType,
    }
  }

  return {
    bills: filteredState.bills,
    totalCount: filteredState.totalCount,
    scanComplete: filteredState.scanComplete,
    page,
    pageSize,
    billType,
    loading: filteredState.loading,
    error: filteredState.error,
    setPage,
    setPageSize,
    setBillType,
  }
}
