import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Tab,
  Tabs,
  Typography,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { useState } from 'react'
import type { Bill } from '../../types/legislation'

interface BillDetailModalProps {
  bill: Bill | null
  open: boolean
  onClose: () => void
}

type TabIndex = 0 | 1

const TABS: Array<{ label: string; key: TabIndex }> = [
  { label: 'English', key: 0 },
  { label: 'Gaeilge', key: 1 },
]

export function BillDetailModal({ bill, open, onClose }: BillDetailModalProps) {
  const [activeTab, setActiveTab] = useState<TabIndex>(0)

  if (!bill) {
    return null
  }

  const titleByTab: Record<TabIndex, string> = {
    0: bill.shortTitleEn || '—',
    1: bill.shortTitleGa || '—',
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="bill-detail-title"
    >
      <DialogTitle id="bill-detail-title" sx={{ pr: 6 }}>
        Bill {bill.billNumber}
        <IconButton
          aria-label="Close bill details"
          onClick={onClose}
          size="small"
          sx={{ position: 'absolute', right: 12, top: 12, color: 'text.secondary' }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ p: 0 }}>
        <Tabs
          value={activeTab}
          onChange={(_, value: TabIndex) => setActiveTab(value)}
          aria-label="Bill title language"
          sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}
        >
          {TABS.map((tab) => (
            <Tab
              key={tab.key}
              label={tab.label}
              id={`bill-tab-${tab.key}`}
              aria-controls={`bill-tabpanel-${tab.key}`}
            />
          ))}
        </Tabs>

        {TABS.map((tab) => (
          <Box
            key={tab.key}
            role="tabpanel"
            id={`bill-tabpanel-${tab.key}`}
            aria-labelledby={`bill-tab-${tab.key}`}
            hidden={activeTab !== tab.key}
            sx={{ p: 3 }}
          >
            {activeTab === tab.key && (
              <Typography variant="body1">{titleByTab[tab.key]}</Typography>
            )}
          </Box>
        ))}
      </DialogContent>
    </Dialog>
  )
}
