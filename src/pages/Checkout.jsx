import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CreditCard, Lock, Check, ArrowLeft, ShoppingBag } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import SEO from '../components/common/SEO'

export default function Checkout() {
  const navigate = useNavigate()
  const { cart, cartTotal, clearCart } = useCart()
  const { user, profile } = useAuth()

  const [shipping, setShipping] = useState({
    name: profile?.full_name || user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  })
  const [payment, setPayment] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  })
  const [processing, setProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(null)

  const shippingCost = cartTotal > 500 ? 0 : 15
  const tax = cartTotal * 0.07
  const total = cartTotal + shippingCost + tax

  const handleShippingChange = (e) => {
    setShipping(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handlePaymentChange = (e) => {
    setPayment(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setProcessing(true)

    try {
      const orderNumber = `ORD-${Date.now().toString().slice(-8)}`

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          order_number: orderNumber,
          user_id: user?.id || null,
          total: total,
          subtotal: cartTotal,
          shipping: shippingCost,
          tax: tax,
          status: 'pending',
          shipping_name: shipping.name,
          shipping_email: shipping.email,
          shipping_phone: shipping.phone,
          shipping_address: shipping.address,
          shipping_city: shipping.city,
          shipping_postal_code: shipping.postalCode,
        })
        .select()
        .single()

      if (orderError) throw orderError

      const orderItems = cart.map(item => ({
        order_id: order.id,
        product_id: item.id,
        product_name: item.name,
        product_price: item.price,
        quantity: item.quantity,
        subtotal: item.price * item.quantity,
      }))

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems)

      if (itemsError) throw itemsError

      setOrderComplete({ orderNumber, total, id: order.id })
      clearCart()
    } catch (err) {
      console.error('Checkout error:', err)
      alert('There was an error processing your order. Please try again.')
    }

    setProcessing(false)
  }

  if (orderComplete) {
    return (
      <>
        <SEO title="Order Confirmation" description="Your order has been placed successfully" />
        <div className="section-container py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto text-center"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="text-green-600" size={40} />
            </div>
            <h1 className="text-3xl font-bold text-navy-900 mb-3">Order Confirmed!</h1>
            <p className="text-gray-600 mb-2">Thank you for your purchase. Your order has been placed successfully.</p>
            <p className="text-lg font-bold text-navy-900 mb-6">Order Number: {orderComplete.orderNumber}</p>
            <p className="text-gray-600 mb-8">
              We have sent a confirmation email with your order details. You can track your order status from your account.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/orders" className="btn-primary">Track Order</Link>
              <Link to="/products" className="btn-secondary">Continue Shopping</Link>
            </div>
          </motion.div>
        </div>
      </>
    )
  }

  if (cart.length === 0) {
    return (
      <>
        <SEO title="Checkout" />
        <div className="section-container py-20">
          <div className="text-center max-w-md mx-auto">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={48} className="text-gray-400" />
            </div>
            <h1 className="text-2xl font-bold text-navy-900 mb-3">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-8">Add some products to your cart before checking out.</p>
            <Link to="/products" className="btn-primary inline-flex">Browse Products</Link>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <SEO title="Checkout" description="Complete your purchase" />

      <div className="bg-navy-900 py-8">
        <div className="section-container">
          <Link to="/cart" className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
            <ArrowLeft size={18} /> Back to Cart
          </Link>
          <h1 className="text-3xl font-bold text-white mt-4">Checkout</h1>
        </div>
      </div>

      <div className="section-container py-8">
        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Shipping info */}
              <div className="card p-6">
                <h2 className="text-xl font-bold text-navy-900 mb-4">Shipping Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-navy-900 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={shipping.name}
                      onChange={handleShippingChange}
                      required
                      className="input-field"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={shipping.email}
                      onChange={handleShippingChange}
                      required
                      className="input-field"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={shipping.phone}
                      onChange={handleShippingChange}
                      required
                      className="input-field"
                      placeholder="+855 12 345 678"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-navy-900 mb-2">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={shipping.address}
                      onChange={handleShippingChange}
                      required
                      className="input-field"
                      placeholder="Street address"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={shipping.city}
                      onChange={handleShippingChange}
                      required
                      className="input-field"
                      placeholder="Phnom Penh"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">Postal Code</label>
                    <input
                      type="text"
                      name="postalCode"
                      value={shipping.postalCode}
                      onChange={handleShippingChange}
                      required
                      className="input-field"
                      placeholder="12000"
                    />
                  </div>
                </div>
              </div>

              {/* Payment info */}
              <div className="card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Lock size={20} className="text-blue-600" />
                  <h2 className="text-xl font-bold text-navy-900">Payment Information</h2>
                </div>
                <p className="text-sm text-gray-500 mb-4 flex items-center gap-1">
                  <Lock size={14} /> Your payment information is encrypted and secure.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-navy-900 mb-2">Card Number</label>
                    <div className="relative">
                      <CreditCard size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="cardNumber"
                        value={payment.cardNumber}
                        onChange={handlePaymentChange}
                        required
                        maxLength={19}
                        className="input-field pl-10"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-navy-900 mb-2">Name on Card</label>
                    <input
                      type="text"
                      name="cardName"
                      value={payment.cardName}
                      onChange={handlePaymentChange}
                      required
                      className="input-field"
                      placeholder="Name as it appears on card"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">Expiry Date</label>
                    <input
                      type="text"
                      name="expiry"
                      value={payment.expiry}
                      onChange={handlePaymentChange}
                      required
                      maxLength={5}
                      className="input-field"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">CVV</label>
                    <input
                      type="text"
                      name="cvv"
                      value={payment.cvv}
                      onChange={handlePaymentChange}
                      required
                      maxLength={4}
                      className="input-field"
                      placeholder="123"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="card p-6 sticky top-24">
                <h2 className="text-xl font-bold text-navy-900 mb-4">Order Summary</h2>

                <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-14 h-14 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                        <img
                          src={item.images?.[0] || 'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=200'}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-navy-900 truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                        <p className="text-sm font-bold text-navy-900">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 border-t border-gray-100 pt-4 mb-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-navy-900">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-medium text-navy-900">
                      {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (7%)</span>
                    <span className="font-medium text-navy-900">${tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 mb-6">
                  <div className="flex justify-between items-baseline">
                    <span className="text-lg font-bold text-navy-900">Total</span>
                    <span className="text-2xl font-bold text-navy-900">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={processing}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {processing ? 'Processing...' : (
                    <>
                      <Lock size={18} /> Place Order
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  By placing your order, you agree to our Terms & Conditions
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}
