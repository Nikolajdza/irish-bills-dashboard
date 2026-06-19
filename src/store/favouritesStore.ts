import { create } from 'zustand'
import type { Bill } from '../types/legislation'

interface FavouritesState {
  favouriteIds: Set<string>
  favouritesList: Bill[]
  toggleFavourite: (bill: Bill) => void
}

export const useFavouritesStore = create<FavouritesState>((set) => ({
  favouriteIds: new Set(),
  favouritesList: [],

  toggleFavourite: (bill: Bill) => {
    set((state) => {
      const nextIds = new Set(state.favouriteIds)
      let nextList: Bill[]

      if (nextIds.has(bill.id)) {
        nextIds.delete(bill.id)
        nextList = state.favouritesList.filter((b) => b.id !== bill.id)
      } else {
        nextIds.add(bill.id)
        nextList = [...state.favouritesList, bill]
      }

      return { favouriteIds: nextIds, favouritesList: nextList }
    })
  },
}))

export const selectFavouritesList = (state: FavouritesState): Bill[] => state.favouritesList

export const selectIsFavourite =
  (id: string) =>
  (state: FavouritesState): boolean =>
    state.favouriteIds.has(id)
