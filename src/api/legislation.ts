import { mapBill } from './mapBill'
import type { Bill, BillType, LegislationApiResponse, LegislationPage } from '../types/legislation'

const LEGISLATION_API = 'https://api.oireachtas.ie/v1/legislation'

// The API has no billType filter param, so filtered requests require
// client-side scanning. 1000 per batch keeps round-trips low.
const FILTER_SCAN_BATCH = 1000

interface FetchBatchParams {
  skip: number
  limit: number
}

async function fetchBatch({ skip, limit }: FetchBatchParams): Promise<LegislationPage> {
  const url = new URL(LEGISLATION_API)
  url.searchParams.set('skip', String(skip))
  url.searchParams.set('limit', String(limit))

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Failed to fetch legislation (${response.status})`)
  }

  const data = (await response.json()) as LegislationApiResponse

  return {
    bills: data.results.map((result) => mapBill(result.bill)),
    totalCount: data.head.counts.billCount,
    hasMore: skip + data.results.length < data.head.counts.billCount,
  }
}

export async function fetchLegislationPage(
  page: number,
  pageSize: number,
): Promise<LegislationPage> {
  return fetchBatch({ skip: page * pageSize, limit: pageSize })
}

export interface FilterScanResult {
  bills: Bill[]
  nextApiSkip: number
  exhausted: boolean
}

export async function scanForFilteredBills(
  billType: BillType,
  fromApiSkip: number,
  targetCount: number,
): Promise<FilterScanResult> {
  const bills: Bill[] = []
  let apiSkip = fromApiSkip

  while (bills.length < targetCount) {
    const batch = await fetchBatch({ skip: apiSkip, limit: FILTER_SCAN_BATCH })
    bills.push(...batch.bills.filter((b) => b.billType === billType))
    apiSkip += batch.bills.length

    if (!batch.hasMore) {
      return { bills, nextApiSkip: apiSkip, exhausted: true }
    }
  }

  return { bills, nextApiSkip: apiSkip, exhausted: false }
}
