import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Eye } from 'lucide-react'
import StarRating from './StarRating'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product)
  }

  const inWishlist = isInWishlist(product.id)
  const hasDiscount = product.compare_at_price && product.compare_at_price > product.price
  const discountPercent = hasDiscount
    ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link to={`/products/${product.slug}`} className="card group block">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            src={product.images?.[0] || 'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=800'}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {hasDiscount && (
              <span className="badge bg-red-500 text-white">-{discountPercent}%</span>
            )}
            {product.is_bestseller && (
              <span className="badge bg-blue-600 text-white">Bestseller</span>
            )}
            {product.is_featured && !product.is_bestseller && (
              <span className="badge bg-green-600 text-white">Featured</span>
            )}
          </div>
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleWishlist}
              className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-colors ${
                inWishlist ? 'bg-red-500 text-white' : 'bg-white text-navy-700 hover:bg-navy-50'
              }`}
              aria-label="Add to wishlist"
            >
              <Heart size={16} className={inWishlist ? 'fill-white' : ''} />
            </button>
            <div className="w-9 h-9 rounded-full bg-white text-navy-700 hover:bg-navy-50 flex items-center justify-center shadow-md">
              <Eye size={16} />
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between mb-1.5">
            <StarRating rating={product.rating || 0} size={14} count={product.review_count || 0} />
          </div>
          <h3 className="font-medium text-navy-900 text-sm mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors min-h-[2.5rem]">
            {product.name}
          </h3>

          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-lg font-bold text-navy-900">
              ${product.price.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-gray-400 line-through">
                ${product.compare_at_price.toFixed(2)}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full btn-primary text-sm py-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart size={16} />
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </Link>
    </motion.div>
  )
}
