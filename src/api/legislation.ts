import { mapBill } from './mapBill'
import type { BillType, LegislationApiResponse, LegislationPage } from '../types/legislation'

const LEGISLATION_API = 'https://api.oireachtas.ie/v1/legislation'
const FILTER_BATCH_SIZE = 100

interface FetchLegislationParams {
  skip: number
  limit: number
}

async function fetchLegislationBatch({
  skip,
  limit,
}: FetchLegislationParams): Promise<LegislationPage> {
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

async function fetchFilteredPage(
  page: number,
  pageSize: number,
  billType: BillType,
): Promise<LegislationPage> {
  const targetSkip = page * pageSize
  let skipped = 0
  const bills: LegislationPage['bills'] = []
  let apiSkip = 0
  let totalCount = 0
  let hasMore = true

  while (bills.length < pageSize && hasMore) {
    const batch = await fetchLegislationBatch({
      skip: apiSkip,
      limit: FILTER_BATCH_SIZE,
    })

    totalCount = batch.totalCount
    const matching = batch.bills.filter((bill) => bill.billType === billType)

    for (const bill of matching) {
      if (skipped < targetSkip) {
        skipped++
        continue
      }

      bills.push(bill)

      if (bills.length >= pageSize) {
        break
      }
    }

    apiSkip += batch.bills.length
    hasMore = batch.hasMore
  }

  return {
    bills,
    totalCount,
    hasMore: bills.length === pageSize && hasMore,
  }
}

export async function fetchLegislationPage(
  page: number,
  pageSize: number,
  billType: BillType | null,
): Promise<LegislationPage> {
  if (!billType) {
    return fetchLegislationBatch({
      skip: page * pageSize,
      limit: pageSize,
    })
  }

  return fetchFilteredPage(page, pageSize, billType)
}
