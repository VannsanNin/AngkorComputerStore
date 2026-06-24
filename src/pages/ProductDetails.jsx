import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ShoppingCart, Heart, Minus, Plus, Star, Check, Truck, Shield,
  RotateCcw, ChevronRight
} from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'
import SEO from '../components/common/SEO'
import StarRating from '../components/common/StarRating'
import ProductCard from '../components/common/ProductCard'

export default function ProductDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { user } = useAuth()

  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [reviewForm, setReviewForm] = useState({ rating: 5, name: '', comment: '' })
  const [submittingReview, setSubmittingReview] = useState(false)

  useEffect(() => {
    fetchProduct()
  }, [slug])

  useEffect(() => {
    if (product) {
      fetchReviews()
      fetchRelated()
    }
  }, [product])

  const fetchProduct = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(name, slug), brands(name, slug)')
      .eq('slug', slug)
      .single()

    if (!error && data) {
      setProduct(data)
      setActiveImage(0)
      setQuantity(1)
    }
    setLoading(false)
  }

  const fetchReviews = async () => {
    const { data } = await supabase
      .from('reviews')
      .select('*')
      .eq('product_id', product.id)
      .order('created_at', { ascending: false })
    setReviews(data || [])
  }

  const fetchRelated = async () => {
    const { data } = await supabase
      .from('products')
      .select('*, categories(name), brands(name)')
      .eq('category_id', product.category_id)
      .neq('id', product.id)
      .limit(4)
    setRelated(data || [])
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
  }

  const handleBuyNow = () => {
    addToCart(product, quantity)
    navigate('/cart')
  }

  const handleWishlist = () => {
    toggleWishlist(product)
  }

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    setSubmittingReview(true)
    const { data, error } = await supabase
      .from('reviews')
      .insert({
        product_id: product.id,
        user_id: user?.id || null,
        rating: reviewForm.rating,
        name: reviewForm.name || user?.email?.split('@')[0] || 'Anonymous',
        comment: reviewForm.comment,
      })
      .select()
      .single()

    if (!error && data) {
      setReviews(prev => [data, ...prev])
      setReviewForm({ rating: 5, name: '', comment: '' })
    }
    setSubmittingReview(false)
  }

  if (loading) {
    return (
      <>
        <SEO title="Product Details" />
        <div className="section-container py-20">
          <div className="animate-pulse">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="aspect-square bg-gray-200 rounded-xl"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                <div className="h-10 bg-gray-200 rounded w-1/3"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }

  if (!product) {
    return (
      <>
        <SEO title="Product Not Found" />
        <div className="section-container py-20 text-center">
          <h1 className="text-3xl font-bold text-navy-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The product you are looking for does not exist.</p>
          <Link to="/products" className="btn-primary">Browse Products</Link>
        </div>
      </>
    )
  }

  const inWishlist = isInWishlist(product.id)
  const hasDiscount = product.compare_at_price && product.compare_at_price > product.price
  const discountPercent = hasDiscount
    ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
    : 0
  const images = product.images?.length ? product.images : ['https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=800']
  const specs = product.specifications || {}

  return (
    <>
      <SEO
        title={product.name}
        description={product.description?.slice(0, 160) || product.name}
        image={images[0]}
      />

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="section-container py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <ChevronRight size={14} />
            <Link to="/products" className="hover:text-blue-600">Products</Link>
            <ChevronRight size={14} />
            {product.categories && (
              <>
                <Link to={`/products?category=${product.categories.slug}`} className="hover:text-blue-600">
                  {product.categories.name}
                </Link>
                <ChevronRight size={14} />
              </>
            )}
            <span className="text-navy-900 font-medium truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product main */}
      <div className="section-container py-8">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Image gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="aspect-square bg-white rounded-xl overflow-hidden border border-gray-100 mb-4">
              <img
                src={images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      activeImage === i ? 'border-blue-600' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {product.brands && (
              <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">
                {product.brands.name}
              </span>
            )}
            <h1 className="text-3xl font-bold text-navy-900 mt-2 mb-3">{product.name}</h1>

            <div className="flex items-center gap-4 mb-4">
              <StarRating rating={product.rating || 0} size={18} showNumber />
              <span className="text-sm text-gray-500">({product.review_count || reviews.length} reviews)</span>
              {product.stock > 0 ? (
                <span className="flex items-center gap-1 text-sm text-green-600 font-medium">
                  <Check size={16} /> In Stock
                </span>
              ) : (
                <span className="text-sm text-red-600 font-medium">Out of Stock</span>
              )}
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-navy-900">${product.price.toFixed(2)}</span>
              {hasDiscount && (
                <>
                  <span className="text-xl text-gray-400 line-through">${product.compare_at_price.toFixed(2)}</span>
                  <span className="badge bg-red-500 text-white">-{discountPercent}%</span>
                </>
              )}
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">
              {product.short_description || product.description?.slice(0, 200)}
            </p>

            {/* Quantity selector */}
            <div className="flex items-center gap-4 mb-6">
              <span className="font-medium text-navy-900">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-2.5 hover:bg-gray-50 transition-colors rounded-l-lg"
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </button>
                <span className="px-6 py-2.5 font-medium min-w-[3rem] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => Math.min(product.stock || 99, q + 1))}
                  className="p-2.5 hover:bg-gray-50 transition-colors rounded-r-lg"
                  disabled={quantity >= (product.stock || 99)}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={20} /> Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="btn-accent flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Buy Now
              </button>
              <button
                onClick={handleWishlist}
                className={`p-3.5 rounded-lg border-2 transition-colors ${
                  inWishlist
                    ? 'border-red-500 bg-red-50 text-red-500'
                    : 'border-gray-300 text-navy-700 hover:border-red-500 hover:text-red-500'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart size={20} className={inWishlist ? 'fill-red-500' : ''} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Truck className="text-blue-600" size={20} />
                </div>
                <span className="text-xs font-medium text-navy-900">Free Shipping</span>
                <span className="text-xs text-gray-500">Orders over $500</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Shield className="text-blue-600" size={20} />
                </div>
                <span className="text-xs font-medium text-navy-900">2-Year Warranty</span>
                <span className="text-xs text-gray-500">On all products</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <RotateCcw className="text-blue-600" size={20} />
                </div>
                <span className="text-xs font-medium text-navy-900">30-Day Returns</span>
                <span className="text-xs text-gray-500">Easy returns</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <div className="flex gap-2 border-b border-gray-200 mb-6 overflow-x-auto">
            {[
              { key: 'description', label: 'Description' },
              { key: 'specifications', label: 'Specifications' },
              { key: 'reviews', label: `Reviews (${reviews.length})` },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-6 py-3 font-medium transition-colors border-b-2 -mb-px whitespace-nowrap ${
                  activeTab === tab.key
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-navy-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {product.description || 'No description available for this product.'}
                </p>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="overflow-x-auto">
                {Object.keys(specs).length > 0 ? (
                  <table className="w-full max-w-2xl">
                    <tbody>
                      {Object.entries(specs).map(([key, value], i) => (
                        <tr key={key} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                          <td className="px-6 py-3 font-medium text-navy-900 capitalize w-1/3">
                            {key.replace(/_/g, ' ')}
                          </td>
                          <td className="px-6 py-3 text-gray-600">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-gray-500">No specifications available.</p>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="grid md:grid-cols-2 gap-8">
                {/* Review form */}
                <div>
                  <h3 className="text-xl font-bold text-navy-900 mb-4">Write a Review</h3>
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">Rating</label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setReviewForm(prev => ({ ...prev, rating: star }))}
                          >
                            <Star
                              size={28}
                              className={
                                star <= reviewForm.rating
                                  ? 'text-yellow-400 fill-yellow-400'
                                  : 'text-gray-300 fill-gray-300'
                              }
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">Name</label>
                      <input
                        type="text"
                        value={reviewForm.name}
                        onChange={(e) => setReviewForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Your name"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">Comment</label>
                      <textarea
                        value={reviewForm.comment}
                        onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
                        placeholder="Share your thoughts about this product..."
                        rows={4}
                        required
                        className="input-field"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submittingReview}
                      className="btn-primary disabled:opacity-50"
                    >
                      {submittingReview ? 'Submitting...' : 'Submit Review'}
                    </button>
                  </form>
                </div>

                {/* Reviews list */}
                <div>
                  <h3 className="text-xl font-bold text-navy-900 mb-4">Customer Reviews</h3>
                  {reviews.length === 0 ? (
                    <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                  ) : (
                    <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                      {reviews.map((review) => (
                        <div key={review.id} className="card p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-navy-900">{review.name}</span>
                            <StarRating rating={review.rating} size={14} />
                          </div>
                          <p className="text-sm text-gray-600">{review.comment}</p>
                          <span className="text-xs text-gray-400 mt-2 block">
                            {new Date(review.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-navy-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
