import { create } from 'zustand'
import type { Bill } from '../types/legislation'

interface FavouritesState {
  favourites: Map<string, Bill>
  toggleFavourite: (bill: Bill) => void
}

export const useFavouritesStore = create<FavouritesState>((set) => ({
  favourites: new Map(),

  toggleFavourite: (bill: Bill) => {
    console.log(`Dispatch favorite request: ${bill.id}`)

    set((state) => {
      const next = new Map(state.favourites)
      if (next.has(bill.id)) {
        next.delete(bill.id)
      } else {
        next.set(bill.id, bill)
      }
      return { favourites: next }
    })
  },
}))

export const selectFavouritesList = (state: FavouritesState): Bill[] =>
  Array.from(state.favourites.values())

export const selectIsFavourite = (id: string) => (state: FavouritesState) =>
  state.favourites.has(id)
