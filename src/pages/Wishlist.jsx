import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart, Trash2 } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import SEO from '../components/common/SEO'

export default function Wishlist() {
  const { wishlist, toggleWishlist, loading } = useWishlist()
  const { addToCart } = useCart()

  if (loading) {
    return (
      <>
        <SEO title="Wishlist" />
        <div className="section-container py-20">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mb-8"></div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl overflow-hidden">
                  <div className="aspect-square bg-gray-200"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-8 bg-gray-200 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    )
  }

  if (wishlist.length === 0) {
    return (
      <>
        <SEO title="Wishlist" description="View your saved products" />
        <div className="section-container py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md mx-auto"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={48} className="text-gray-400" />
            </div>
            <h1 className="text-2xl font-bold text-navy-900 mb-3">Your Wishlist is Empty</h1>
            <p className="text-gray-600 mb-8">
              Save your favorite products here to keep track of items you love.
            </p>
            <Link to="/products" className="btn-primary inline-flex">
              Browse Products
            </Link>
          </motion.div>
        </div>
      </>
    )
  }

  return (
    <>
      <SEO title="Wishlist" description="View your saved products" />

      <div className="bg-navy-900 py-12">
        <div className="section-container">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">My Wishlist</h1>
          <p className="text-gray-400">{wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved</p>
        </div>
      </div>

      <div className="section-container py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((product, i) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="card overflow-hidden group"
            >
              <Link to={`/products/${product.slug}`} className="block relative aspect-square overflow-hidden bg-gray-100">
                <img
                  src={product.images?.[0] || 'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=600'}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>

              <div className="p-4">
                <h3 className="font-medium text-navy-900 text-sm mb-1 line-clamp-2 min-h-[2.5rem]">
                  {product.name}
                </h3>
                <p className="text-lg font-bold text-navy-900 mb-3">
                  ${product.price.toFixed(2)}
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => addToCart(product, 1)}
                    disabled={product.stock === 0}
                    className="btn-primary flex-1 text-sm py-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingCart size={16} />
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="p-2.5 border-2 border-gray-300 text-gray-400 hover:border-red-500 hover:text-red-500 rounded-lg transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link to="/products" className="btn-secondary inline-flex">
            Continue Shopping
          </Link>
        </div>
      </div>
    </>
  )
}
