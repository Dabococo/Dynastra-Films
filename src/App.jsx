import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import HomePage from './pages/HomePage'
import BandesDemoPage from './pages/BandesDemoPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'
import ProjectsPage from './pages/ProjectsPage'
import RentalHubPage from './pages/RentalHubPage'
import RentalDetailPage from './pages/RentalDetailPage'
import TeamPage from './pages/TeamPage'
import LegalPage from './pages/LegalPage'
import AdhesionPage from './pages/AdhesionPage'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="projets" element={<ProjectsPage />} />
          <Route path="location" element={<RentalHubPage />} />
          <Route path="location/:categoryId" element={<RentalDetailPage />} />
          <Route path="bandes-demo" element={<BandesDemoPage />} />
          <Route path="equipe" element={<TeamPage />} />
          <Route path="fondateurs" element={<Navigate to="/equipe" replace />} />
          <Route path="costumes" element={<Navigate to="/location/costumes" replace />} />
          <Route path="galerie" element={<GalleryPage />} />
          <Route path="adhesion" element={<AdhesionPage />} />
          <Route path="mentions-legales" element={<LegalPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
