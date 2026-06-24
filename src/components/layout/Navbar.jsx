import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu, X, ShoppingCart, Heart, User, Search, ChevronDown, LogOut, Package, LayoutDashboard
} from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useAuth } from '../../context/AuthContext'

const categories = [
  { name: 'Laptops', slug: 'laptops' },
  { name: 'Desktop Computers', slug: 'desktop-computers' },
  { name: 'Computer Components', slug: 'computer-components' },
  { name: 'Monitors', slug: 'monitors' },
  { name: 'Keyboards', slug: 'keyboards' },
  { name: 'Mice', slug: 'mice' },
  { name: 'Gaming Accessories', slug: 'gaming-accessories' },
  { name: 'Networking Equipment', slug: 'networking-equipment' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { cartCount } = useCart()
  const { wishlistCount } = useWishlist()
  const { user, profile, isAdmin, signOut } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setMobileOpen(false)
    }
  }

  const handleSignOut = async () => {
    await signOut()
    setUserMenuOpen(false)
    navigate('/')
  }

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-navy-900 shadow-lg' : 'bg-navy-900'}`}>
      <div className="bg-navy-950 text-gray-300 text-xs py-2 hidden md:block">
        <div className="section-container flex justify-between items-center">
          <span>Free shipping on orders over $500 | Call us: +855 23 456 789</span>
          <div className="flex items-center gap-4">
            <Link to="/orders" className="hover:text-white transition-colors">Track Order</Link>
            <span>|</span>
            <Link to="/contact" className="hover:text-white transition-colors">Support</Link>
          </div>
        </div>
      </div>

      <nav className="section-container py-4">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-white font-display font-bold text-lg block leading-tight">Angkor</span>
              <span className="text-blue-400 text-xs block leading-tight">Computer Store</span>
            </div>
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="w-full pl-4 pr-12 py-2.5 rounded-lg bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:bg-white focus:text-navy-900 focus:placeholder-gray-500 focus:border-blue-500 outline-none transition-all"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500">
                <Search size={20} />
              </button>
            </div>
          </form>

          <div className="flex items-center gap-2 md:gap-4">
            <Link to="/wishlist" className="relative p-2 text-white hover:text-blue-400 transition-colors">
              <Heart size={22} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative p-2 text-white hover:text-blue-400 transition-colors">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-1 p-2 text-white hover:text-blue-400 transition-colors"
                >
                  <User size={22} />
                  <ChevronDown size={16} className="hidden md:block" />
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden"
                      >
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="font-medium text-navy-900 text-sm">{profile?.full_name || user.email}</p>
                          <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        </div>
                        <div className="py-1">
                          <Link
                            to="/orders"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-navy-700 hover:bg-gray-50 transition-colors"
                          >
                            <Package size={16} /> My Orders
                          </Link>
                          {isAdmin && (
                            <Link
                              to="/admin"
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center gap-2 px-4 py-2 text-sm text-navy-700 hover:bg-gray-50 transition-colors"
                            >
                              <LayoutDashboard size={16} /> Admin Dashboard
                            </Link>
                          )}
                          <button
                            onClick={handleSignOut}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                          >
                            <LogOut size={16} /> Sign Out
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                <User size={18} /> Login
              </Link>
            )}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-white"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-1 mt-4 -mb-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3 py-2 text-sm font-medium rounded-md transition-colors ${isActive ? 'text-blue-400' : 'text-gray-300 hover:text-white'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `px-3 py-2 text-sm font-medium rounded-md transition-colors ${isActive ? 'text-blue-400' : 'text-gray-300 hover:text-white'}`
            }
          >
            All Products
          </NavLink>
          {categories.slice(0, 5).map((cat) => (
            <NavLink
              key={cat.slug}
              to={`/products?category=${cat.slug}`}
              className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white rounded-md transition-colors"
            >
              {cat.name}
            </NavLink>
          ))}
          <div className="relative group">
            <button className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white rounded-md transition-colors flex items-center gap-1">
              More <ChevronDown size={14} />
            </button>
            <div className="absolute left-0 top-full mt-1 w-56 bg-white rounded-lg shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              {categories.slice(5).map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/products?category=${cat.slug}`}
                  className="block px-4 py-2.5 text-sm text-navy-700 hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `px-3 py-2 text-sm font-medium rounded-md transition-colors ml-auto ${isActive ? 'text-blue-400' : 'text-gray-300 hover:text-white'}`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `px-3 py-2 text-sm font-medium rounded-md transition-colors ${isActive ? 'text-blue-400' : 'text-gray-300 hover:text-white'}`
            }
          >
            Contact
          </NavLink>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-navy-900 border-t border-white/10 overflow-hidden"
          >
            <div className="section-container py-4 space-y-3">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-4 pr-12 py-2.5 rounded-lg bg-white/10 text-white placeholder-gray-400 border border-white/20 outline-none"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Search size={20} />
                </button>
              </form>

              <div className="space-y-1">
                <Link to="/" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                  Home
                </Link>
                <Link to="/products" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                  All Products
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/products?category=${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-md transition-colors text-sm pl-6"
                  >
                    {cat.name}
                  </Link>
                ))}
                <Link to="/about" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                  About
                </Link>
                <Link to="/contact" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                  Contact
                </Link>
                {!user && (
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-blue-400 hover:text-blue-300 hover:bg-white/5 rounded-md transition-colors font-medium">
                    Login / Register
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
