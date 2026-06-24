import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, Clock, Truck, CheckCircle, ChevronDown } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import SEO from '../components/common/SEO'

const statusSteps = [
  { key: 'pending', label: 'Pending', icon: Clock },
  { key: 'processing', label: 'Processing', icon: Clock },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle },
]

const getStatusIndex = (status) => {
  const idx = statusSteps.findIndex(s => s.key === status)
  return idx >= 0 ? idx : 0
}

export default function OrderTracking() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    if (user) fetchOrders()
    else setLoading(false)
  }, [user])

  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (!error) setOrders(data || [])
    setLoading(false)
  }

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  if (!user) {
    return (
      <>
        <SEO title="Order Tracking" />
        <div className="section-container py-20 text-center">
          <Package size={48} className="text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-navy-900 mb-3">Please Sign In</h1>
          <p className="text-gray-600 mb-6">You need to be logged in to view your orders.</p>
          <Link to="/login" className="btn-primary inline-flex">Sign In</Link>
        </div>
      </>
    )
  }

  if (loading) {
    return (
      <>
        <SEO title="Order Tracking" />
        <div className="section-container py-20">
          <div className="animate-pulse space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </>
    )
  }

  if (orders.length === 0) {
    return (
      <>
        <SEO title="Order Tracking" description="Track your orders" />
        <div className="section-container py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md mx-auto"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package size={48} className="text-gray-400" />
            </div>
            <h1 className="text-2xl font-bold text-navy-900 mb-3">No Orders Yet</h1>
            <p className="text-gray-600 mb-8">You have not placed any orders yet. Start shopping to see your orders here.</p>
            <Link to="/products" className="btn-primary inline-flex">Browse Products</Link>
          </motion.div>
        </div>
      </>
    )
  }

  return (
    <>
      <SEO title="Order Tracking" description="Track your orders and view order history" />

      <div className="bg-navy-900 py-12">
        <div className="section-container">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">My Orders</h1>
          <p className="text-gray-400">Track and manage your orders</p>
        </div>
      </div>

      <div className="section-container py-8">
        <div className="space-y-4">
          {orders.map((order, i) => {
            const currentStep = getStatusIndex(order.status)
            const isExpanded = expandedId === order.id
            const shipping = order.shipping || 0
            const tax = order.tax || 0

            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="card overflow-hidden"
              >
                {/* Order header */}
                <button
                  onClick={() => toggleExpand(order.id)}
                  className="w-full p-5 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                      <Package className="text-blue-600" size={24} />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-navy-900">{order.order_number}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(order.created_at).toLocaleDateString('en-US', {
                          year: 'numeric', month: 'short', day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <p className="font-bold text-navy-900">${order.total.toFixed(2)}</p>
                      <span className={`badge ${
                        order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                        order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'processing' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </div>
                </button>

                {/* Status tracker */}
                <div className="px-5 pb-5 border-t border-gray-100 pt-5">
                  <div className="flex items-center justify-between max-w-2xl mx-auto mb-2">
                    {statusSteps.map((step, idx) => {
                      const isCompleted = idx <= currentStep
                      const isCurrent = idx === currentStep
                      return (
                        <div key={step.key} className="flex items-center flex-1 last:flex-none">
                          <div className="flex flex-col items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                              isCompleted ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'
                            } ${isCurrent ? 'ring-4 ring-blue-100' : ''}`}>
                              <step.icon size={18} />
                            </div>
                            <span className={`text-xs mt-1 font-medium ${
                              isCompleted ? 'text-navy-900' : 'text-gray-400'
                            }`}>
                              {step.label}
                            </span>
                          </div>
                          {idx < statusSteps.length - 1 && (
                            <div className={`flex-1 h-1 mx-2 rounded transition-colors ${
                              idx < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                            }`} />
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Expanded details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 border-t border-gray-100 pt-5">
                        <div className="grid md:grid-cols-3 gap-6">
                          {/* Order items */}
                          <div className="md:col-span-2">
                            <h4 className="font-bold text-navy-900 mb-3">Order Items</h4>
                            <div className="space-y-3">
                              {order.order_items?.map((item) => (
                                <div key={item.id} className="flex items-center gap-3">
                                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                                    <Package size={20} className="text-gray-400" />
                                  </div>
                                  <div className="flex-1">
                                    <p className="text-sm font-medium text-navy-900">{item.product_name}</p>
                                    <p className="text-xs text-gray-500">Qty: {item.quantity} × ${item.product_price.toFixed(2)}</p>
                                  </div>
                                  <p className="text-sm font-bold text-navy-900">${item.subtotal.toFixed(2)}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Shipping & payment */}
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-bold text-navy-900 mb-2">Shipping Address</h4>
                              <div className="text-sm text-gray-600 space-y-0.5">
                                <p>{order.shipping_name}</p>
                                <p>{order.shipping_address}</p>
                                <p>{order.shipping_city}, {order.shipping_postal_code}</p>
                                <p>{order.shipping_phone}</p>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-bold text-navy-900 mb-2">Payment Summary</h4>
                              <div className="text-sm space-y-1">
                                <div className="flex justify-between text-gray-600">
                                  <span>Subtotal</span>
                                  <span>${order.subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                  <span>Shipping</span>
                                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                  <span>Tax</span>
                                  <span>${tax.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between font-bold text-navy-900 pt-1 border-t border-gray-100">
                                  <span>Total</span>
                                  <span>${order.total.toFixed(2)}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </>
  )
}
