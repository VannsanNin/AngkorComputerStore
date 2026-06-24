import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import SEO from '../components/common/SEO'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart()

  const shipping = cartTotal > 500 || cartTotal === 0 ? 0 : 15
  const tax = cartTotal * 0.07
  const total = cartTotal + shipping + tax

  if (cart.length === 0) {
    return (
      <>
        <SEO title="Shopping Cart" description="View your shopping cart" />
        <div className="section-container py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md mx-auto"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={48} className="text-gray-400" />
            </div>
            <h1 className="text-2xl font-bold text-navy-900 mb-3">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-8">
              Looks like you have not added anything to your cart yet. Start shopping to find great deals!
            </p>
            <Link to="/products" className="btn-primary inline-flex">
              Continue Shopping <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </>
    )
  }

  return (
    <>
      <SEO title="Shopping Cart" description="View your shopping cart and proceed to checkout" />

      <div className="bg-navy-900 py-12">
        <div className="section-container">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Shopping Cart</h1>
          <p className="text-gray-400">{cartCount} item{cartCount !== 1 ? 's' : ''} in your cart</p>
        </div>
      </div>

      <div className="section-container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                    className="card p-4 flex gap-4"
                  >
                    <Link to={`/products/${item.slug}`} className="shrink-0">
                      <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
                        <img
                          src={item.images?.[0] || 'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=200'}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </Link>

                    <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1">
                        <Link to={`/products/${item.slug}`}>
                          <h3 className="font-semibold text-navy-900 hover:text-blue-600 transition-colors">
                            {item.name}
                          </h3>
                        </Link>
                        {item.brands?.name && (
                          <p className="text-sm text-gray-500 mt-1">{item.brands.name}</p>
                        )}
                        <p className="text-lg font-bold text-navy-900 mt-2 sm:hidden">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 hover:bg-gray-50 transition-colors rounded-l-lg"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="px-4 py-2 font-medium min-w-[3rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 hover:bg-gray-50 transition-colors rounded-r-lg"
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        <p className="text-lg font-bold text-navy-900 hidden sm:block w-20 text-right">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="mt-6">
              <Link to="/products" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:gap-3 transition-all">
                <ArrowLeft size={18} /> Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-xl font-bold text-navy-900 mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-navy-900">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium text-navy-900">
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (7%)</span>
                  <span className="font-medium text-navy-900">${tax.toFixed(2)}</span>
                </div>
              </div>

              {cartTotal < 500 && cartTotal > 0 && (
                <div className="bg-blue-50 text-blue-700 text-sm p-3 rounded-lg mb-4">
                  Add ${(500 - cartTotal).toFixed(2)} more to get FREE shipping!
                </div>
              )}

              <div className="border-t border-gray-100 pt-4 mb-6">
                <div className="flex justify-between items-baseline">
                  <span className="text-lg font-bold text-navy-900">Total</span>
                  <span className="text-2xl font-bold text-navy-900">${total.toFixed(2)}</span>
                </div>
              </div>

              <Link to="/checkout" className="btn-primary w-full">
                Proceed to Checkout <ArrowRight size={18} />
              </Link>

              <p className="text-xs text-gray-500 text-center mt-4">
                Secure checkout with SSL encryption
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
