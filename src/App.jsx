import { Routes, Route } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToHash from './components/ScrollToHash'
import Home from './pages/Home'
import ResidentialServices from './pages/ResidentialServices'
import CommercialServices from './pages/CommercialServices'
import CarpetCleaning from './pages/CarpetCleaning'
import ServicePage from './pages/ServicePage'
import NotFound from './pages/NotFound'
import { SERVICE_PAGES } from './servicePages'

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/residential" element={<ResidentialServices />} />
          <Route path="/commercial" element={<CommercialServices />} />
          <Route path="/carpet-cleaning-canberra" element={<CarpetCleaning />} />
          {SERVICE_PAGES.map((p) => (
            <Route key={p.path} path={p.path} element={<ServicePage page={p} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Analytics />
    </>
  )
}
