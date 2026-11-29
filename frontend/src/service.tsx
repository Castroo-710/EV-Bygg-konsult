import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './components/Header'
import ServicePage from './components/ServicePage'
import Footer from './components/Footer'
import { services } from './data/services'

const root = document.getElementById('root')!
const service = services.find((candidate) => candidate.slug === root.dataset.service)

if (!service) {
  throw new Error(`Unknown service: ${root.dataset.service}`)
}

createRoot(root).render(
  <StrictMode>
    <Header />
    <main>
      <ServicePage service={service} />
    </main>
    <Footer />
  </StrictMode>,
)
