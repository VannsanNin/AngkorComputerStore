import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SlidersHorizontal, X, Search } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import SEO from '../components/common/SEO'
import ProductCard from '../components/common/ProductCard'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    minPrice: '',
    maxPrice: '',
    sort: 'featured',
  })

  useEffect(() => {
    fetchFilters()
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [filters])

  const fetchFilters = async () => {
    const [catRes, brandRes] = await Promise.all([
      supabase.from('categories').select('*').order('name'),
      supabase.from('brands').select('*').order('name'),
    ])
    setCategories(catRes.data || [])
    setBrands(brandRes.data || [])
  }

  const fetchProducts = async () => {
    setLoading(true)
    let query = supabase.from('products').select('*, categories(name, slug), brands(name, slug)')

    if (filters.category) {
      const cat = categories.find(c => c.slug === filters.category)
      if (cat) query = query.eq('category_id', cat.id)
    }
    if (filters.brand) {
      const brand = brands.find(b => b.slug === filters.brand)
      if (brand) query = query.eq('brand_id', brand.id)
    }
    if (filters.search) {
      query = query.ilike('name', `%${filters.search}%`)
    }
    if (filters.minPrice) {
      query = query.gte('price', parseFloat(filters.minPrice))
    }
    if (filters.maxPrice) {
      query = query.lte('price', parseFloat(filters.maxPrice))
    }

    switch (filters.sort) {
      case 'price-low':
        query = query.order('price', { ascending: true })
        break
      case 'price-high':
        query = query.order('price', { ascending: false })
        break
      case 'rating':
        query = query.order('rating', { ascending: false })
        break
      case 'newest':
        query = query.order('created_at', { ascending: false })
        break
      default:
        query = query.order('is_featured', { ascending: false })
    }

    const { data, error } = await query
    if (!error) setProducts(data || [])
    setLoading(false)
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    if (key === 'category' || key === 'search') {
      const params = new URLSearchParams(searchParams)
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
      setSearchParams(params)
    }
  }

  const clearFilters = () => {
    setFilters({ search: '', category: '', brand: '', minPrice: '', maxPrice: '', sort: 'featured' })
    setSearchParams({})
  }

  const hasActiveFilters = filters.category || filters.brand || filters.minPrice || filters.maxPrice || filters.search

  return (
    <>
      <SEO title="Products" description="Browse our wide selection of computers, laptops, components, and accessories." />

      <div className="bg-navy-900 py-12">
        <div className="section-container">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">All Products</h1>
          <p className="text-gray-400">Discover our complete range of premium tech products</p>
        </div>
      </div>

      <div className="section-container py-8">
        <div className="mb-6">
          <div className="relative max-w-2xl">
            <input
              type="text"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              placeholder="Search products..."
              className="w-full pl-4 pr-12 py-3 rounded-lg border border-gray-300 focus:border-navy-500 focus:ring-2 focus:ring-navy-200 outline-none"
            />
            <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar filters - desktop */}
          <aside className="hidden md:block w-64 shrink-0">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-navy-900">Filters</h3>
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="text-sm text-blue-600 hover:underline">
                    Clear All
                  </button>
                )}
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-navy-900 mb-3 text-sm">Category</h4>
                <div className="space-y-2">
                  <label className="flex items-center cursor-pointer">
                    <input type="radio" name="category" checked={!filters.category} onChange={() => handleFilterChange('category', '')} className="mr-2 text-blue-600" />
                    <span className="text-sm text-gray-600">All Categories</span>
                  </label>
                  {categories.map((cat) => (
                    <label key={cat.id} className="flex items-center cursor-pointer">
                      <input type="radio" name="category" checked={filters.category === cat.slug} onChange={() => handleFilterChange('category', cat.slug)} className="mr-2 text-blue-600" />
                      <span className="text-sm text-gray-600">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-navy-900 mb-3 text-sm">Brand</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  <label className="flex items-center cursor-pointer">
                    <input type="radio" name="brand" checked={!filters.brand} onChange={() => handleFilterChange('brand', '')} className="mr-2 text-blue-600" />
                    <span className="text-sm text-gray-600">All Brands</span>
                  </label>
                  {brands.map((brand) => (
                    <label key={brand.id} className="flex items-center cursor-pointer">
                      <input type="radio" name="brand" checked={filters.brand === brand.slug} onChange={() => handleFilterChange('brand', brand.slug)} className="mr-2 text-blue-600" />
                      <span className="text-sm text-gray-600">{brand.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-navy-900 mb-3 text-sm">Price Range</h4>
                <div className="flex items-center gap-2">
                  <input type="number" placeholder="Min" value={filters.minPrice} onChange={(e) => handleFilterChange('minPrice', e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:border-navy-500 outline-none" />
                  <span className="text-gray-400">-</span>
                  <input type="number" placeholder="Max" value={filters.maxPrice} onChange={(e) => handleFilterChange('maxPrice', e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:border-navy-500 outline-none" />
                </div>
              </div>
            </div>
          </aside>

          {/* Products grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600">
                {loading ? 'Loading...' : `${products.length} product${products.length !== 1 ? 's' : ''} found`}
              </p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(true)}
                  className="md:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm"
                >
                  <SlidersHorizontal size={16} /> Filters
                </button>
                <select
                  value={filters.sort}
                  onChange={(e) => handleFilterChange('sort', e.target.value)}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:border-navy-500 outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-4">
                {filters.category && (
                  <span className="badge bg-blue-100 text-blue-700 px-3 py-1">
                    {categories.find(c => c.slug === filters.category)?.name}
                    <button onClick={() => handleFilterChange('category', '')} className="ml-1.5"><X size={12} /></button>
                  </span>
                )}
                {filters.brand && (
                  <span className="badge bg-blue-100 text-blue-700 px-3 py-1">
                    {brands.find(b => b.slug === filters.brand)?.name}
                    <button onClick={() => handleFilterChange('brand', '')} className="ml-1.5"><X size={12} /></button>
                  </span>
                )}
                {filters.search && (
                  <span className="badge bg-blue-100 text-blue-700 px-3 py-1">
                    "{filters.search}"
                    <button onClick={() => handleFilterChange('search', '')} className="ml-1.5"><X size={12} /></button>
                  </span>
                )}
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl overflow-hidden animate-pulse">
                    <div className="aspect-square bg-gray-200"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                      <div className="h-10 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg mb-4">No products found matching your criteria.</p>
                <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)}></div>
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl overflow-y-auto"
          >
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-semibold text-navy-900">Filters</h3>
              <button onClick={() => setShowFilters(false)} className="p-2"><X size={20} /></button>
            </div>
            <div className="p-4">
              <div className="mb-6">
                <h4 className="font-medium text-navy-900 mb-3 text-sm">Category</h4>
                <div className="space-y-2">
                  <label className="flex items-center cursor-pointer">
                    <input type="radio" name="m-category" checked={!filters.category} onChange={() => handleFilterChange('category', '')} className="mr-2 text-blue-600" />
                    <span className="text-sm text-gray-600">All Categories</span>
                  </label>
                  {categories.map((cat) => (
                    <label key={cat.id} className="flex items-center cursor-pointer">
                      <input type="radio" name="m-category" checked={filters.category === cat.slug} onChange={() => handleFilterChange('category', cat.slug)} className="mr-2 text-blue-600" />
                      <span className="text-sm text-gray-600">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-navy-900 mb-3 text-sm">Brand</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  <label className="flex items-center cursor-pointer">
                    <input type="radio" name="m-brand" checked={!filters.brand} onChange={() => handleFilterChange('brand', '')} className="mr-2 text-blue-600" />
                    <span className="text-sm text-gray-600">All Brands</span>
                  </label>
                  {brands.map((brand) => (
                    <label key={brand.id} className="flex items-center cursor-pointer">
                      <input type="radio" name="m-brand" checked={filters.brand === brand.slug} onChange={() => handleFilterChange('brand', brand.slug)} className="mr-2 text-blue-600" />
                      <span className="text-sm text-gray-600">{brand.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-navy-900 mb-3 text-sm">Price Range</h4>
                <div className="flex items-center gap-2">
                  <input type="number" placeholder="Min" value={filters.minPrice} onChange={(e) => handleFilterChange('minPrice', e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg" />
                  <span className="text-gray-400">-</span>
                  <input type="number" placeholder="Max" value={filters.maxPrice} onChange={(e) => handleFilterChange('maxPrice', e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg" />
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={clearFilters} className="flex-1 btn-secondary text-sm">Clear</button>
                <button onClick={() => setShowFilters(false)} className="flex-1 btn-primary text-sm">Apply</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  )
}
