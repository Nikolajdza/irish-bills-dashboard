import { beforeEach, describe, expect, it } from 'vitest'
import { selectFavouritesList, selectIsFavourite, useFavouritesStore } from './favouritesStore'
import type { Bill } from '../types/legislation'

function makeBill(id: string): Bill {
  return {
    id,
    billNumber: `${id}/2024`,
    billType: 'Public',
    status: 'Current',
    sponsor: 'Test Sponsor',
    shortTitleEn: 'Test Bill',
    shortTitleGa: '',
  }
}

beforeEach(() => {
  useFavouritesStore.setState({ favouriteIds: new Set(), favouritesList: [] })
})

describe('favouritesStore', () => {
  it('adds a bill to favourites', () => {
    const bill = makeBill('bill-1')
    useFavouritesStore.getState().toggleFavourite(bill)

    const state = useFavouritesStore.getState()
    expect(selectIsFavourite('bill-1')(state)).toBe(true)
    expect(selectFavouritesList(state)).toHaveLength(1)
  })

  it('removes a bill that is already in favourites', () => {
    const bill = makeBill('bill-1')
    useFavouritesStore.getState().toggleFavourite(bill)
    useFavouritesStore.getState().toggleFavourite(bill)

    const state = useFavouritesStore.getState()
    expect(selectIsFavourite('bill-1')(state)).toBe(false)
    expect(selectFavouritesList(state)).toHaveLength(0)
  })

  it('does not create duplicates when toggled on twice', () => {
    const bill = makeBill('bill-1')
    useFavouritesStore.getState().toggleFavourite(bill)
    useFavouritesStore.getState().toggleFavourite(bill)
    useFavouritesStore.getState().toggleFavourite(bill)

    expect(selectFavouritesList(useFavouritesStore.getState())).toHaveLength(1)
  })

  it('handles multiple different bills independently', () => {
    const a = makeBill('bill-a')
    const b = makeBill('bill-b')
    useFavouritesStore.getState().toggleFavourite(a)
    useFavouritesStore.getState().toggleFavourite(b)
    useFavouritesStore.getState().toggleFavourite(a)

    const state = useFavouritesStore.getState()
    expect(selectIsFavourite('bill-a')(state)).toBe(false)
    expect(selectIsFavourite('bill-b')(state)).toBe(true)
    expect(selectFavouritesList(state)).toHaveLength(1)
  })
})
