import { createContext, useContext, useEffect, useState } from 'react'

const Ctx = createContext(null)

function usePersisted(key, init) {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init } catch { return init }
  })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* ignore */ } }, [key, v])
  return [v, setV]
}

export function StoreProvider({ children }) {
  const [cart, setCart] = usePersisted('mia_cart', [])
  const [wishlist, setWishlist] = usePersisted('mia_wishlist', [])
  const [compare, setCompare] = usePersisted('mia_compare', [])
  const [cartOpen, setCartOpen] = useState(false)
  const [quickView, setQuickView] = useState(null)

  const addToCart = (item) => {
    setCart((c) => {
      const key = item.slug + '|' + (item.variationId || '')
      const ex = c.find((i) => i.key === key)
      if (ex) return c.map((i) => (i.key === key ? { ...i, qty: i.qty + item.qty } : i))
      return [...c, { ...item, key }]
    })
    setCartOpen(true)
  }
  const updateQty = (key, qty) => setCart((c) => c.map((i) => (i.key === key ? { ...i, qty: Math.max(1, qty) } : i)))
  const removeItem = (key) => setCart((c) => c.filter((i) => i.key !== key))
  const clearCart = () => setCart([])
  const toggle = (setter) => (slug) => setter((l) => (l.includes(slug) ? l.filter((s) => s !== slug) : [...l, slug]))

  const count = cart.reduce((s, i) => s + i.qty, 0)
  const subtotal = cart.reduce((s, i) => s + i.qty * i.price, 0)

  return (
    <Ctx.Provider value={{
      cart, addToCart, updateQty, removeItem, clearCart, count, subtotal, cartOpen, setCartOpen,
      wishlist, toggleWishlist: toggle(setWishlist), compare, toggleCompare: toggle(setCompare),
      quickView, setQuickView,
    }}>
      {children}
    </Ctx.Provider>
  )
}

export const useStore = () => useContext(Ctx)
