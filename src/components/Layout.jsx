import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Header from './Header.jsx'
import OfflineBanner from './OfflineBanner.jsx'
import Footer from './Footer.jsx'
import ReloadPrompt from './ReloadPrompt.jsx'
import { Loading } from './Status.jsx'

function Layout() {
  return (
    <div className="app-shell">
      <Header />
      <OfflineBanner />
      <main className="container">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ReloadPrompt />
    </div>
  )
}

export default Layout
