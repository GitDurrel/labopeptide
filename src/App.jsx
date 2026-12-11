import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { StoreProvider } from './store'
import Layout from './components/Layout'

// Chaque page est chargée seulement quand le visiteur l'ouvre.
const Home = lazy(() => import('./pages/Home'))
const Shop = lazy(() => import('./pages/Shop'))
const Product = lazy(() => import('./pages/Product'))
const NotFound = lazy(() => import('./pages/NotFound'))

const cartPage = (name) => lazy(() => import('./pages/CartPages').then((m) => ({ default: m[name] })))
const Account = cartPage('Account')
const Cart = cartPage('Cart')
const Checkout = cartPage('Checkout')
const Compare = cartPage('Compare')
const Wishlist = cartPage('Wishlist')

const staticPage = (name) => lazy(() => import('./pages/Static').then((m) => ({ default: m[name] })))
const About = staticPage('About')
const Blog = staticPage('Blog')
const Certificate = staticPage('Certificate')
const Contact = staticPage('Contact')
const Faqs = staticPage('Faqs')
const Privacy = staticPage('Privacy')
const Refund = staticPage('Refund')
const Science = staticPage('Science')

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="product-category/:cat" element={<Shop />} />
            <Route path="product/:slug" element={<Product />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="my-account" element={<Account />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="compare" element={<Compare />} />
            <Route path="about-us-3" element={<About />} />
            <Route path="contact-us" element={<Contact />} />
            <Route path="our-science" element={<Science />} />
            <Route path="coa" element={<Certificate />} />
            <Route path="faqs" element={<Faqs />} />
            <Route path="refund_returns" element={<Refund />} />
            <Route path="privacy-policy" element={<Privacy />} />
            <Route path="blog" element={<Blog />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  )
}
