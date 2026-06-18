import type { Bill, LegislationApiBill } from '../types/legislation'

function getPrimarySponsor(bill: LegislationApiBill): string {
  const primary = bill.sponsors.find((entry) => entry.sponsor.isPrimary) ?? bill.sponsors[0]

  if (!primary) {
    return '—'
  }

  return primary.sponsor.by.showAs ?? primary.sponsor.as.showAs ?? '—'
}

export function mapBill(bill: LegislationApiBill): Bill {
  return {
    id: bill.uri,
    billNumber: `${bill.billNo}/${bill.billYear}`,
    billType: bill.billType,
    status: bill.status,
    sponsor: getPrimarySponsor(bill),
    shortTitleEn: bill.shortTitleEn,
    shortTitleGa: bill.shortTitleGa,
  }
}
