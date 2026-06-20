import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchLegislationPage, scanForFilteredBills } from '../api/legislation'
import type { Bill } from '../types/legislation'
import { useBills } from './useBills'

vi.mock('../api/legislation', () => ({
  fetchLegislationPage: vi.fn(),
  scanForFilteredBills: vi.fn(),
}))

function makePageBills(count: number): Bill[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `ie/bill/${i}`,
    billNumber: `${i}/2024`,
    billType: 'Public' as const,
    status: 'Current',
    sponsor: 'Test Sponsor',
    shortTitleEn: 'Test Bill',
    shortTitleGa: '',
  }))
}

function makeFilteredBills(count: number, type: 'Public' | 'Private' = 'Private'): Bill[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `ie/bill/${type.toLowerCase()}/${i}`,
    billNumber: `P${i}/2024`,
    billType: type,
    status: 'Current',
    sponsor: 'Sponsor',
    shortTitleEn: 'Test Bill',
    shortTitleGa: '',
  }))
}

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  })
  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  }
}

beforeEach(() => {
  vi.mocked(fetchLegislationPage).mockResolvedValue({
    bills: makePageBills(10),
    totalCount: 100,
    hasMore: true,
  })
  vi.mocked(scanForFilteredBills).mockResolvedValue({
    bills: [],
    nextApiSkip: 1000,
    exhausted: false,
  })
})

afterEach(() => {
  vi.clearAllMocks()
})

describe('useBills — unfiltered mode', () => {
  it('starts loading and resolves with bills and exact count', async () => {
    const { result } = renderHook(() => useBills(), { wrapper: createWrapper() })

    expect(result.current.loading).toBe(true)
    expect(result.current.billType).toBeNull()
    expect(result.current.scanComplete).toBe(true)

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.bills).toHaveLength(10)
    expect(result.current.totalCount).toBe(100)
    expect(result.current.page).toBe(0)
    expect(result.current.pageSize).toBe(10)
  })

  it('setPage fetches the requested page', async () => {
    const { result } = renderHook(() => useBills(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.loading).toBe(false))

    act(() => result.current.setPage(2))

    expect(result.current.page).toBe(2)
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(vi.mocked(fetchLegislationPage)).toHaveBeenCalledWith(2, 10)
  })

  it('setPageSize changes page size and resets to page 0', async () => {
    const { result } = renderHook(() => useBills(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.loading).toBe(false))

    act(() => result.current.setPage(3))
    expect(result.current.page).toBe(3)

    act(() => result.current.setPageSize(25))
    expect(result.current.pageSize).toBe(25)
    expect(result.current.page).toBe(0)
  })
})

describe('useBills — filtered mode', () => {
  it('switches to loading state when billType is set', async () => {
    const { result } = renderHook(() => useBills(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.loading).toBe(false))

    act(() => result.current.setBillType('Private'))

    expect(result.current.billType).toBe('Private')
    expect(result.current.loading).toBe(true)
    expect(result.current.page).toBe(0)
  })

  it('returns scanned bills and marks scan complete when exhausted', async () => {
    vi.mocked(scanForFilteredBills).mockResolvedValueOnce({
      bills: makeFilteredBills(5),
      nextApiSkip: 1000,
      exhausted: true,
    })

    const { result } = renderHook(() => useBills(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.loading).toBe(false))

    act(() => result.current.setBillType('Private'))
    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.bills).toHaveLength(5)
    expect(result.current.totalCount).toBe(5)
    expect(result.current.scanComplete).toBe(true)
    expect(result.current.billType).toBe('Private')
  })

  it('scanComplete is false when more records remain', async () => {
    vi.mocked(scanForFilteredBills).mockResolvedValueOnce({
      bills: makeFilteredBills(10),
      nextApiSkip: 1000,
      exhausted: false,
    })

    const { result } = renderHook(() => useBills(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.loading).toBe(false))

    act(() => result.current.setBillType('Private'))
    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.scanComplete).toBe(false)
    expect(result.current.totalCount).toBe(10)
  })

  it('setBillType resets page to 0', async () => {
    const { result } = renderHook(() => useBills(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.loading).toBe(false))

    act(() => result.current.setPage(3))
    act(() => result.current.setBillType('Public'))

    expect(result.current.page).toBe(0)
  })

  it('switching back to null restores unfiltered mode', async () => {
    vi.mocked(scanForFilteredBills).mockResolvedValueOnce({
      bills: makeFilteredBills(3),
      nextApiSkip: 100,
      exhausted: true,
    })

    const { result } = renderHook(() => useBills(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.loading).toBe(false))

    act(() => result.current.setBillType('Private'))
    await waitFor(() => expect(result.current.bills).toHaveLength(3))

    act(() => result.current.setBillType(null))

    expect(result.current.billType).toBeNull()
    expect(result.current.page).toBe(0)
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.bills).toHaveLength(10)
    expect(result.current.scanComplete).toBe(true)
  })

  it('sets error state when scan throws', async () => {
    vi.mocked(scanForFilteredBills).mockRejectedValueOnce(new Error('Network error'))

    const { result } = renderHook(() => useBills(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.loading).toBe(false))

    act(() => result.current.setBillType('Private'))
    await waitFor(() => expect(result.current.error).toBe('Network error'))

    expect(result.current.loading).toBe(false)
    expect(result.current.bills).toHaveLength(0)
  })
})
