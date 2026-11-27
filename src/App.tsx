import { useEffect } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import ArticlePage from './pages/ArticlePage'
import BlogPage from './pages/BlogPage'
import Home from './pages/Home'
import SecurityPage from './pages/SecurityPage'
import PricingPage from './pages/PricingPage'
import PrivacyPage from './pages/PrivacyPage'
import ProductPage from './pages/ProductPage'
import WorkPage from './pages/WorkPage'

/** Scroll to top on page change, or to the #hash target if there is one. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView())
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])
  return null
}

function Layout() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="work" element={<WorkPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="products/:slug" element={<ProductPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<ArticlePage collection="blog" />} />
          <Route path="breach-to-patch" element={<SecurityPage />} />
          <Route path="breach-to-patch/:slug" element={<ArticlePage collection="security" />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
