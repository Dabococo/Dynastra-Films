import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import HomePage from './pages/HomePage'
import CostumesPage from './pages/CostumesPage'
import BandesDemoPage from './pages/BandesDemoPage'
import GalleryPage from './pages/GalleryPage'
import FoundersPage from './pages/FoundersPage'
import ContactPage from './pages/ContactPage'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="costumes" element={<CostumesPage />} />
          <Route path="bandes-demo" element={<BandesDemoPage />} />
          <Route path="galerie" element={<GalleryPage />} />
          <Route path="fondateurs" element={<FoundersPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
