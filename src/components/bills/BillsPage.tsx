import { Badge, Box, Tab, Tabs } from '@mui/material'
import { useState } from 'react'
import { selectFavouritesList, useFavouritesStore } from '../../store/favouritesStore'
import { BillsView } from './BillsView'
import { FavouritesView } from './FavouritesView'

type TabValue = 0 | 1

export function BillsPage() {
  const [activeTab, setActiveTab] = useState<TabValue>(0)
  const favourites = useFavouritesStore(selectFavouritesList)

  return (
    <Box>
      <Tabs
        value={activeTab}
        onChange={(_, value: TabValue) => setActiveTab(value)}
        aria-label="Bills view"
        sx={{
          mb: 3,
          borderBottom: 1,
          borderColor: 'divider',
          '& .MuiTab-root': { px: 2.5 },
        }}
      >
        <Tab label="All Bills" id="tab-all" aria-controls="tabpanel-all" />
        <Tab
          label={
            favourites.length > 0 ? (
              <Badge badgeContent={favourites.length} color="primary" sx={{ pr: 1.5 }}>
                Favourites
              </Badge>
            ) : (
              'Favourites'
            )
          }
          id="tab-favourites"
          aria-controls="tabpanel-favourites"
        />
      </Tabs>

      <Box role="tabpanel" id="tabpanel-all" aria-labelledby="tab-all" hidden={activeTab !== 0}>
        {activeTab === 0 && <BillsView />}
      </Box>

      <Box
        role="tabpanel"
        id="tabpanel-favourites"
        aria-labelledby="tab-favourites"
        hidden={activeTab !== 1}
      >
        {activeTab === 1 && <FavouritesView />}
      </Box>
    </Box>
  )
}
