import { useState } from 'react'
import { Sidedrawer } from "./sidedrawer"
import { SlButton, SlIcon } from './shoelace'

export const Sidenav = () => {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen)
  }

  return (
    <div className="fn-sidenav">
      <div>
        <SlButton variant="default" size="small" circle onClick={handleDrawerToggle}>
          <SlIcon name="person-raised-hand" />
        </SlButton>
      </div>
      <Sidedrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  )
}