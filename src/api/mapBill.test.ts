import { describe, expect, it } from 'vitest'
import { mapBill } from './mapBill'
import type { LegislationApiBill } from '../types/legislation'

function makeBill(overrides: Partial<LegislationApiBill> = {}): LegislationApiBill {
  return {
    uri: 'ie/bill/2024/1',
    billNo: '1',
    billYear: '2024',
    billType: 'Public',
    status: 'Current',
    shortTitleEn: 'Finance Bill',
    shortTitleGa: 'Bille Airgeadais',
    sponsors: [],
    ...overrides,
  }
}

function makeSponsor(isPrimary: boolean, by: string | null, as_: string | null) {
  return {
    sponsor: {
      isPrimary,
      by: { showAs: by, uri: null },
      as: { showAs: as_, uri: null },
    },
  }
}

describe('mapBill', () => {
  it('maps uri as id and formats bill number', () => {
    const bill = mapBill(makeBill())
    expect(bill.id).toBe('ie/bill/2024/1')
    expect(bill.billNumber).toBe('1/2024')
  })

  it('picks the primary sponsor by.showAs', () => {
    const bill = mapBill(
      makeBill({
        sponsors: [
          makeSponsor(false, 'Secondary Name', null),
          makeSponsor(true, 'Primary Name', null),
        ],
      }),
    )
    expect(bill.sponsor).toBe('Primary Name')
  })

  it('falls back to as.showAs when by.showAs is null', () => {
    const bill = mapBill(
      makeBill({
        sponsors: [makeSponsor(true, null, 'Fallback Name')],
      }),
    )
    expect(bill.sponsor).toBe('Fallback Name')
  })

  it('falls back to first sponsor when no primary is marked', () => {
    const bill = mapBill(
      makeBill({
        sponsors: [makeSponsor(false, 'Only Sponsor', null)],
      }),
    )
    expect(bill.sponsor).toBe('Only Sponsor')
  })

  it('returns em dash when sponsors list is empty', () => {
    const bill = mapBill(makeBill({ sponsors: [] }))
    expect(bill.sponsor).toBe('—')
  })

  it('passes through billType, status and titles unchanged', () => {
    const bill = mapBill(makeBill({ billType: 'Private', status: 'Enacted' }))
    expect(bill.billType).toBe('Private')
    expect(bill.status).toBe('Enacted')
    expect(bill.shortTitleEn).toBe('Finance Bill')
    expect(bill.shortTitleGa).toBe('Bille Airgeadais')
  })
})
