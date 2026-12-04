import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { StoreProvider } from './store'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import { Account, Cart, Checkout, Compare, Wishlist } from './pages/CartPages'
import { About, Blog, Certificate, Contact, Faqs, Privacy, Refund, Science } from './pages/Static'
import NotFound from './pages/NotFound'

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
