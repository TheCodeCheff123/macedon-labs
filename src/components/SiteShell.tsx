import type { ReactNode } from 'react'
import Footer from './Footer'
import Header from './Header'
import Snowfall from './Snowfall'

/** Header, footer and seasonal snow around every public page. The studio doesn't use it. */
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <Snowfall />
    </>
  )
}
