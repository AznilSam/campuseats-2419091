import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Loading } from './Status.jsx'

function Layout() {
  return (
    <div className="app-shell">
      <Header />
      <main className="container">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default Layout