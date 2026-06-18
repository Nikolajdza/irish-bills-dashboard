import { mapBill } from './mapBill'
import type { Bill, BillType, LegislationApiResponse, LegislationPage } from '../types/legislation'

const LEGISLATION_API = 'https://api.oireachtas.ie/v1/legislation'
const FETCH_BATCH_SIZE = 1000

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

/**
 * Fetches all bills matching the given type by exhausting the API in
 * large batches. The result is intended to be cached in the calling hook
 * so that subsequent page changes are instant client-side slices.
 */
export async function fetchAllBillsByType(billType: BillType): Promise<Bill[]> {
  const collected: Bill[] = []
  let skip = 0

  while (true) {
    const batch = await fetchBatch({ skip, limit: FETCH_BATCH_SIZE })
    collected.push(...batch.bills.filter((b) => b.billType === billType))

    if (!batch.hasMore) break
    skip += batch.bills.length
  }

  return collected
}
