import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Package, ShoppingBag, Users, DollarSign,
  Plus, Edit, Trash2, X, Search
} from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import SEO from '../components/common/SEO'

const tabs = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'products', label: 'Products', icon: Package },
  { key: 'orders', label: 'Orders', icon: ShoppingBag },
  { key: 'customers', label: 'Customers', icon: Users },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [stats, setStats] = useState({ revenue: 0, orders: 0, products: 0, customers: 0 })
  const [recentOrders, setRecentOrders] = useState([])
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [editingProduct, setEditingProduct] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    fetchAll()
  }, [])

  const fetchAll = async () => {
    setLoading(true)
    await Promise.all([fetchStats(), fetchRecentOrders(), fetchProducts(), fetchOrders(), fetchCustomers()])
    setLoading(false)
  }

  const fetchStats = async () => {
    const [ordersRes, productsRes, customersRes] = await Promise.all([
      supabase.from('orders').select('total'),
      supabase.from('products').select('id', { count: 'exact' }),
      supabase.from('profiles').select('id', { count: 'exact' }),
    ])

    const revenue = ordersRes.data?.reduce((sum, o) => sum + (o.total || 0), 0) || 0
    setStats({
      revenue,
      orders: ordersRes.data?.length || 0,
      products: productsRes.count || 0,
      customers: customersRes.count || 0,
    })
  }

  const fetchRecentOrders = async () => {
    const { data } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5)
    setRecentOrders(data || [])
  }

  const fetchProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select('*, categories(name), brands(name)')
      .order('created_at', { ascending: false })
    setProducts(data || [])
  }

  const fetchOrders = async () => {
    const { data } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .order('created_at', { ascending: false })
    setOrders(data || [])
  }

  const fetchCustomers = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
    setCustomers(data || [])
  }

  const handleDeleteProduct = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return
    await supabase.from('products').delete().eq('id', id)
    fetchProducts()
    fetchStats()
  }

  const handleEditProduct = (product) => {
    setEditingProduct(product || {
      name: '', slug: '', price: 0, compare_at_price: 0, stock: 0,
      description: '', category_id: '', brand_id: '', images: []
    })
    setShowModal(true)
  }

  const handleSaveProduct = async (e) => {
    e.preventDefault()
    if (editingProduct.id) {
      await supabase.from('products').update({
        name: editingProduct.name,
        slug: editingProduct.slug,
        price: parseFloat(editingProduct.price),
        compare_at_price: parseFloat(editingProduct.compare_at_price) || null,
        stock: parseInt(editingProduct.stock),
        description: editingProduct.description,
      }).eq('id', editingProduct.id)
    } else {
      await supabase.from('products').insert({
        name: editingProduct.name,
        slug: editingProduct.slug,
        price: parseFloat(editingProduct.price),
        compare_at_price: parseFloat(editingProduct.compare_at_price) || null,
        stock: parseInt(editingProduct.stock),
        description: editingProduct.description,
      })
    }
    setShowModal(false)
    fetchProducts()
    fetchStats()
  }

  const handleUpdateOrderStatus = async (orderId, status) => {
    await supabase.from('orders').update({ status }).eq('id', orderId)
    fetchOrders()
  }

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const statCards = [
    { label: 'Revenue', value: `$${stats.revenue.toFixed(2)}`, icon: DollarSign, color: 'bg-green-100 text-green-600' },
    { label: 'Orders', value: stats.orders, icon: ShoppingBag, color: 'bg-blue-100 text-blue-600' },
    { label: 'Products', value: stats.products, icon: Package, color: 'bg-purple-100 text-purple-600' },
    { label: 'Customers', value: stats.customers, icon: Users, color: 'bg-orange-100 text-orange-600' },
  ]

  return (
    <>
      <SEO title="Admin Dashboard" description="Manage your store" />

      <div className="bg-navy-900 py-8">
        <div className="section-container">
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-gray-400 mt-1">Manage your store operations</p>
        </div>
      </div>

      <div className="section-container py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-3 font-medium transition-colors border-b-2 -mb-px whitespace-nowrap ${
                activeTab === tab.key
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-navy-900'
              }`}
            >
              <tab.icon size={18} /> {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="animate-pulse space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-28 bg-gray-200 rounded-xl"></div>
              ))}
            </div>
            <div className="h-64 bg-gray-200 rounded-xl"></div>
          </div>
        ) : (
          <>
            {/* Overview tab */}
            {activeTab === 'overview' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {statCards.map((card, i) => (
                    <div key={i} className="card p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${card.color}`}>
                          <card.icon size={24} />
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-navy-900">{card.value}</p>
                      <p className="text-sm text-gray-500">{card.label}</p>
                    </div>
                  ))}
                </div>

                <div className="card p-6">
                  <h2 className="text-xl font-bold text-navy-900 mb-4">Recent Orders</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 text-left text-sm text-gray-500">
                          <th className="pb-3 font-medium">Order #</th>
                          <th className="pb-3 font-medium">Date</th>
                          <th className="pb-3 font-medium">Customer</th>
                          <th className="pb-3 font-medium">Total</th>
                          <th className="pb-3 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentOrders.map((order) => (
                          <tr key={order.id} className="border-b border-gray-100 text-sm">
                            <td className="py-3 font-medium text-navy-900">{order.order_number}</td>
                            <td className="py-3 text-gray-600">
                              {new Date(order.created_at).toLocaleDateString()}
                            </td>
                            <td className="py-3 text-gray-600">{order.shipping_name || 'N/A'}</td>
                            <td className="py-3 font-medium text-navy-900">${order.total.toFixed(2)}</td>
                            <td className="py-3">
                              <span className={`badge ${
                                order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                                order.status === 'processing' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-gray-100 text-gray-700'
                              }`}>
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Products tab */}
            {activeTab === 'products' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search products..."
                      className="input-field pl-10"
                    />
                  </div>
                  <button onClick={() => handleEditProduct(null)} className="btn-primary whitespace-nowrap">
                    <Plus size={18} /> Add Product
                  </button>
                </div>

                <div className="card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 text-left text-sm text-gray-500">
                          <th className="p-4 font-medium">Product</th>
                          <th className="p-4 font-medium">Category</th>
                          <th className="p-4 font-medium">Price</th>
                          <th className="p-4 font-medium">Stock</th>
                          <th className="p-4 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map((product) => (
                          <tr key={product.id} className="border-b border-gray-100 text-sm">
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                                  <img
                                    src={product.images?.[0] || 'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=100'}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <span className="font-medium text-navy-900">{product.name}</span>
                              </div>
                            </td>
                            <td className="p-4 text-gray-600">{product.categories?.name || 'N/A'}</td>
                            <td className="p-4 font-medium text-navy-900">${product.price.toFixed(2)}</td>
                            <td className="p-4">
                              <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>
                                {product.stock}
                              </span>
                            </td>
                            <td className="p-4">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleEditProduct(product)}
                                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                  <Edit size={16} />
                                </button>
                                <button
                                  onClick={() => handleDeleteProduct(product.id)}
                                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Orders tab */}
            {activeTab === 'orders' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 text-left text-sm text-gray-500">
                          <th className="p-4 font-medium">Order #</th>
                          <th className="p-4 font-medium">Date</th>
                          <th className="p-4 font-medium">Customer</th>
                          <th className="p-4 font-medium">Total</th>
                          <th className="p-4 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => (
                          <tr key={order.id} className="border-b border-gray-100 text-sm">
                            <td className="p-4 font-medium text-navy-900">{order.order_number}</td>
                            <td className="p-4 text-gray-600">
                              {new Date(order.created_at).toLocaleDateString()}
                            </td>
                            <td className="p-4 text-gray-600">{order.shipping_name || 'N/A'}</td>
                            <td className="p-4 font-medium text-navy-900">${order.total.toFixed(2)}</td>
                            <td className="p-4">
                              <select
                                value={order.status}
                                onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:border-blue-500 outline-none"
                              >
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Customers tab */}
            {activeTab === 'customers' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 text-left text-sm text-gray-500">
                          <th className="p-4 font-medium">Name</th>
                          <th className="p-4 font-medium">Email</th>
                          <th className="p-4 font-medium">Phone</th>
                          <th className="p-4 font-medium">Joined</th>
                          <th className="p-4 font-medium">Admin</th>
                        </tr>
                      </thead>
                      <tbody>
                        {customers.map((customer) => (
                          <tr key={customer.id} className="border-b border-gray-100 text-sm">
                            <td className="p-4 font-medium text-navy-900">
                              {customer.full_name || 'N/A'}
                            </td>
                            <td className="p-4 text-gray-600">{customer.email || 'N/A'}</td>
                            <td className="p-4 text-gray-600">{customer.phone || 'N/A'}</td>
                            <td className="p-4 text-gray-600">
                              {customer.created_at ? new Date(customer.created_at).toLocaleDateString() : 'N/A'}
                            </td>
                            <td className="p-4">
                              {customer.is_admin ? (
                                <span className="badge bg-blue-100 text-blue-700">Admin</span>
                              ) : (
                                <span className="badge bg-gray-100 text-gray-600">Customer</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>

      {/* Product edit modal */}
      <AnimatePresence>
        {showModal && editingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50"
              onClick={() => setShowModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-navy-900">
                  {editingProduct.id ? 'Edit Product' : 'Add Product'}
                </h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-navy-900 mb-2">Name</label>
                  <input
                    type="text"
                    value={editingProduct.name || ''}
                    onChange={(e) => setEditingProduct(prev => ({ ...prev, name: e.target.value }))}
                    required
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-900 mb-2">Slug</label>
                  <input
                    type="text"
                    value={editingProduct.slug || ''}
                    onChange={(e) => setEditingProduct(prev => ({ ...prev, slug: e.target.value }))}
                    required
                    className="input-field"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">Price</label>
                    <input
                      type="number"
                      step="0.01"
                      value={editingProduct.price || ''}
                      onChange={(e) => setEditingProduct(prev => ({ ...prev, price: e.target.value }))}
                      required
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">Compare At</label>
                    <input
                      type="number"
                      step="0.01"
                      value={editingProduct.compare_at_price || ''}
                      onChange={(e) => setEditingProduct(prev => ({ ...prev, compare_at_price: e.target.value }))}
                      className="input-field"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-900 mb-2">Stock</label>
                  <input
                    type="number"
                    value={editingProduct.stock || ''}
                    onChange={(e) => setEditingProduct(prev => ({ ...prev, stock: e.target.value }))}
                    required
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-900 mb-2">Description</label>
                  <textarea
                    value={editingProduct.description || ''}
                    onChange={(e) => setEditingProduct(prev => ({ ...prev, description: e.target.value }))}
                    rows={4}
                    className="input-field"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="submit" className="btn-primary flex-1">
                    {editingProduct.id ? 'Save Changes' : 'Add Product'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
