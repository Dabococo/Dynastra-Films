import { Outlet } from 'react-router-dom'
import Nav from '../components/Nav'
import ScrollToTop from '../components/ScrollToTop'

export default function RootLayout() {
  return (
    <>
      <div className="letterbox-top" />
      <div className="letterbox-bottom" />
      <div className="grain" style={{ position: 'fixed', zIndex: 55 }} />

      <ScrollToTop />
      <Nav />

      <main className="page">
        <Outlet />
      </main>
    </>
  )
}
