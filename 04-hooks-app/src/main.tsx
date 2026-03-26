import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import { HooksApp } from './HooksApp'
import { TrafficLight } from './01-useState/TafficLight'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TrafficLight />
    {/* <HooksApp /> */}
  </StrictMode>,
)
