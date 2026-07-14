import { Outlet } from 'react-router-dom'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import ScrollToTop from '../components/ScrollToTop'
import CinemaIntro from '../components/CinemaIntro'

export default function RootLayout() {
  return (
    <>
      <CinemaIntro />
      <div className="letterbox-top" />
      <div className="letterbox-bottom" />
      <div className="grain" style={{ position: 'fixed', zIndex: 55 }} />

      <ScrollToTop />
      <Nav />

      <main className="page">
        <Outlet />
      </main>

      <Footer />
    </>
  )
}
