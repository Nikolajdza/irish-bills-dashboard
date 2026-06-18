export type BillType = 'Public' | 'Private'

export interface Bill {
  id: string
  billNumber: string
  billType: BillType
  status: string
  sponsor: string
  shortTitleEn: string
  shortTitleGa: string
}

export interface LegislationApiSponsor {
  sponsor: {
    isPrimary: boolean
    as: { showAs: string | null; uri: string | null }
    by: { showAs: string | null; uri: string | null }
  }
}

export interface LegislationApiBill {
  uri: string
  billNo: string
  billYear: string
  billType: BillType
  status: string
  shortTitleEn: string
  shortTitleGa: string
  sponsors: LegislationApiSponsor[]
}

export interface LegislationApiResult {
  bill: LegislationApiBill
}

export interface LegislationApiResponse {
  head: {
    counts: {
      billCount: number
      resultCount: number
    }
  }
  results: LegislationApiResult[]
}

export interface LegislationPage {
  bills: Bill[]
  totalCount: number
  hasMore: boolean
}
