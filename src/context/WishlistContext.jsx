import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from './AuthContext'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
  const { user } = useAuth()
  const [wishlist, setWishlist] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      fetchWishlist()
    } else {
      const saved = localStorage.getItem('angkor_wishlist')
      setWishlist(saved ? JSON.parse(saved) : [])
    }
  }, [user])

  useEffect(() => {
    if (!user) {
      localStorage.setItem('angkor_wishlist', JSON.stringify(wishlist))
    }
  }, [wishlist, user])

  const fetchWishlist = async () => {
    if (!user) return
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('wishlist')
        .select('product_id, products(*)')
        .eq('user_id', user.id)
      if (!error && data) {
        setWishlist(data.map(item => item.products))
      }
    } catch (err) {
      console.error('Error fetching wishlist:', err)
    }
    setLoading(false)
  }

  const toggleWishlist = async (product) => {
    if (user) {
      const existing = wishlist.find(item => item.id === product.id)
      if (existing) {
        await supabase.from('wishlist').delete().eq('user_id', user.id).eq('product_id', product.id)
        setWishlist(prev => prev.filter(item => item.id !== product.id))
      } else {
        await supabase.from('wishlist').insert({ user_id: user.id, product_id: product.id })
        setWishlist(prev => [...prev, product])
      }
    } else {
      const existing = wishlist.find(item => item.id === product.id)
      if (existing) {
        setWishlist(prev => prev.filter(item => item.id !== product.id))
      } else {
        setWishlist(prev => [...prev, product])
      }
    }
  }

  const isInWishlist = (productId) => wishlist.some(item => item.id === productId)
  const wishlistCount = wishlist.length

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist, wishlistCount, loading }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) throw new Error('useWishlist must be used within WishlistProvider')
  return context
}
