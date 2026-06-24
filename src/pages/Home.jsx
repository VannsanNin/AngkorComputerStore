import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Truck, Shield, Headphones, CreditCard, Star, Quote
} from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import SEO from '../components/common/SEO'
import ProductCard from '../components/common/ProductCard'

const categoryIcons = {
  'laptops': '💻',
  'desktop-computers': '🖥️',
  'computer-components': '⚙️',
  'monitors': '🖥️',
  'keyboards': '⌨️',
  'mice': '🖱️',
  'gaming-accessories': '🎮',
  'networking-equipment': '📡',
}

const testimonials = [
  {
    name: 'Sok Pisey',
    role: 'Software Developer',
    rating: 5,
    text: 'Angkor Computer Store has been my go-to for all my tech needs. Their product quality and customer service are unmatched in Phnom Penh. Highly recommended!',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Chan Dara',
    role: 'Gaming Enthusiast',
    rating: 5,
    text: 'I built my entire gaming setup with parts from here. The staff really know their stuff and helped me choose the perfect components. My RTX 4090 rig is a beast!',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Lim Vichea',
    role: 'Business Owner',
    rating: 5,
    text: 'We equipped our entire office with computers from Angkor. Great prices, fast delivery, and excellent after-sales support. They truly understand business needs.',
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
]

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [bestsellerProducts, setBestsellerProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHomeData()
  }, [])

  const fetchHomeData = async () => {
    try {
      const [featuredRes, bestsellerRes, categoriesRes] = await Promise.all([
        supabase.from('products').select('*, categories(name), brands(name)').eq('is_featured', true).limit(8),
        supabase.from('products').select('*, categories(name), brands(name)').eq('is_bestseller', true).limit(8),
        supabase.from('categories').select('*').order('name'),
      ])

      setFeaturedProducts(featuredRes.data || [])
      setBestsellerProducts(bestsellerRes.data || [])
      setCategories(categoriesRes.data || [])
    } catch (err) {
      console.error('Error fetching home data:', err)
    }
    setLoading(false)
  }

  return (
    <>
      <SEO
        title="Home"
        description="Angkor Computer Store - Premium computers, laptops, components, and accessories at competitive prices in Cambodia."
        keywords="computer store Cambodia, laptops Phnom Penh, gaming PC, computer components"
      />

      {/* Hero Section */}
      <section className="relative bg-navy-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950"></div>
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
            <div className="w-full h-full bg-gradient-to-l from-blue-600 to-transparent"></div>
          </div>
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="section-container relative py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-blue-600/20 text-blue-400 rounded-full text-sm font-medium mb-6 border border-blue-600/30">
                Welcome to Angkor Computer Store
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight text-balance">
                Power Up Your <span className="text-blue-400">Digital World</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-lg">
                Discover premium laptops, desktops, gaming gear, and computer components from top brands. Quality you can trust, prices you will love.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="btn-accent text-base px-8 py-3.5">
                  Shop Now <ArrowRight size={20} />
                </Link>
                <Link to="/about" className="btn-secondary text-base px-8 py-3.5 bg-white/10 text-white border-white/30 hover:bg-white/20">
                  Learn More
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
                <div>
                  <p className="text-3xl font-bold text-white">10K+</p>
                  <p className="text-sm text-gray-400">Happy Customers</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">500+</p>
                  <p className="text-sm text-gray-400">Products</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">15+</p>
                  <p className="text-sm text-gray-400">Top Brands</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden md:block"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-blue-600/20 rounded-3xl blur-3xl"></div>
                <img
                  src="https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=900"
                  alt="Premium computer setup"
                  className="relative rounded-2xl shadow-2xl w-full"
                />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Shield className="text-green-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-navy-900 text-sm">2-Year Warranty</p>
                    <p className="text-xs text-gray-500">On all products</p>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="absolute -top-6 -right-6 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Truck className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-navy-900 text-sm">Free Delivery</p>
                    <p className="text-xs text-gray-500">Orders over $500</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="section-container py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders over $500' },
              { icon: Shield, title: 'Secure Payment', desc: '100% protected payments' },
              { icon: Headphones, title: '24/7 Support', desc: 'Dedicated support team' },
              { icon: CreditCard, title: 'Easy Returns', desc: '30-day return policy' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 bg-navy-50 rounded-lg flex items-center justify-center shrink-0">
                  <feature.icon className="text-navy-700" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-navy-900 text-sm">{feature.title}</p>
                  <p className="text-xs text-gray-500">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-container py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-navy-900 mb-2">Shop by Category</h2>
          <p className="text-gray-600">Find exactly what you need from our wide range of products</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/products?category=${cat.slug}`}
                className="group flex flex-col items-center justify-center p-6 bg-white rounded-xl border border-gray-100 hover:border-blue-500 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-navy-50 group-hover:bg-blue-50 rounded-2xl flex items-center justify-center mb-3 text-3xl transition-colors">
                  {categoryIcons[cat.slug] || '📦'}
                </div>
                <h3 className="font-medium text-navy-900 text-sm text-center group-hover:text-blue-600 transition-colors">
                  {cat.name}
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-16">
        <div className="section-container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-2">Featured Products</h2>
              <p className="text-gray-600">Hand-picked products we think you will love</p>
            </div>
            <Link to="/products" className="hidden md:flex items-center gap-2 text-blue-600 font-medium hover:gap-3 transition-all">
              View All <ArrowRight size={18} />
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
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
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Promo banner */}
      <section className="section-container py-16">
        <div className="relative bg-gradient-to-r from-navy-800 to-navy-900 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}></div>
          <div className="relative grid md:grid-cols-2 gap-8 items-center p-8 md:p-12">
            <div>
              <span className="inline-block px-4 py-1.5 bg-blue-600 text-white rounded-full text-sm font-medium mb-4">
                Limited Time Offer
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Up to 30% Off Gaming Gear
              </h2>
              <p className="text-gray-300 mb-6">
                Upgrade your gaming setup with premium accessories at unbeatable prices. Offer ends soon!
              </p>
              <Link to="/products?category=gaming-accessories" className="btn-accent">
                Shop Gaming Accessories <ArrowRight size={18} />
              </Link>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.pexels.com/photos/2588757/pexels-photo-2588757.jpeg?auto=compress&cs=tinysrgb&w=700"
                alt="Gaming accessories sale"
                className="rounded-xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-gray-50 py-16">
        <div className="section-container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-2">Best Sellers</h2>
              <p className="text-gray-600">Our most popular products chosen by customers</p>
            </div>
            <Link to="/products" className="hidden md:flex items-center gap-2 text-blue-600 font-medium hover:gap-3 transition-all">
              View All <ArrowRight size={18} />
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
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
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {bestsellerProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-container py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-navy-900 mb-2">What Our Customers Say</h2>
          <p className="text-gray-600">Real reviews from real customers</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
            >
              <Quote className="text-blue-200 mb-4" size={32} />
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} size={18} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-navy-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-navy-900 py-16">
        <div className="section-container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Join Our Newsletter</h2>
            <p className="text-gray-300 mb-8">
              Subscribe to get the latest updates on new products, special offers, and tech tips delivered straight to your inbox.
            </p>
            <form
              onSubmit={(e) => { e.preventDefault(); e.target.reset(); }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:border-blue-500 outline-none"
              />
              <button type="submit" className="btn-accent whitespace-nowrap">
                Subscribe
              </button>
            </form>
            <p className="text-xs text-gray-500 mt-4">
              By subscribing, you agree to our Privacy Policy. No spam, unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
