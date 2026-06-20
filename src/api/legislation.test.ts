import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { scanForFilteredBills } from './legislation'
import type { LegislationApiResponse } from '../types/legislation'

function makeApiResponse(
  bills: Array<{ billType: 'Public' | 'Private' }>,
  totalCount: number,
  skip: number,
): LegislationApiResponse {
  return {
    head: { counts: { billCount: totalCount, resultCount: bills.length } },
    results: bills.map((b, i) => ({
      bill: {
        uri: `ie/bill/${skip + i}`,
        billNo: String(skip + i),
        billYear: '2024',
        billType: b.billType,
        status: 'Current',
        shortTitleEn: 'Test Bill',
        shortTitleGa: '',
        sponsors: [],
      },
    })),
  }
}

describe('scanForFilteredBills', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  function mockFetch(pages: LegislationApiResponse[]) {
    let call = 0
    vi.mocked(fetch).mockImplementation(() => {
      const data = pages[call++]
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(data),
      } as Response)
    })
  }

  it('returns matching bills and stops once targetCount is reached', async () => {
    const batch = [
      ...Array.from({ length: 90 }, () => ({ billType: 'Public' as const })),
      ...Array.from({ length: 10 }, () => ({ billType: 'Private' as const })),
    ]
    mockFetch([makeApiResponse(batch, 6000, 0)])

    const result = await scanForFilteredBills('Private', 0, 5)

    expect(result.bills).toHaveLength(10)
    expect(result.bills.every((b) => b.billType === 'Private')).toBe(true)
    expect(result.exhausted).toBe(false)
    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it('sets exhausted when the API has no more pages', async () => {
    const batch = Array.from({ length: 28 }, () => ({ billType: 'Private' as const }))
    mockFetch([makeApiResponse(batch, 28, 0)])

    const result = await scanForFilteredBills('Private', 0, 50)

    expect(result.exhausted).toBe(true)
    expect(result.bills).toHaveLength(28)
  })

  it('continues scanning across multiple batches', async () => {
    const batch1 = Array.from({ length: 10 }, () => ({ billType: 'Public' as const }))
    const batch2 = Array.from({ length: 5 }, () => ({ billType: 'Private' as const }))

    mockFetch([makeApiResponse(batch1, 15, 0), makeApiResponse(batch2, 15, 10)])

    const result = await scanForFilteredBills('Private', 0, 3)

    expect(result.bills).toHaveLength(5)
    expect(result.exhausted).toBe(true)
    expect(fetch).toHaveBeenCalledTimes(2)
  })

  it('throws when the API returns a non-ok response', async () => {
    vi.mocked(fetch).mockResolvedValue({ ok: false, status: 503 } as Response)

    await expect(scanForFilteredBills('Public', 0, 10)).rejects.toThrow('503')
  })
})
