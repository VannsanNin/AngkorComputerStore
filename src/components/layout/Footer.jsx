import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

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

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-gray-400">
      <div className="border-b border-white/10">
        <div className="section-container py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-white text-2xl font-bold mb-2">Stay Updated</h3>
              <p className="text-gray-400">Subscribe to our newsletter for the latest deals and product launches.</p>
            </div>
            <form className="flex gap-3" onSubmit={(e) => { e.preventDefault(); e.target.reset(); }}>
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 text-white placeholder-gray-500 border border-white/20 focus:border-blue-500 outline-none"
              />
              <button type="submit" className="btn-accent whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="section-container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <div>
                <span className="text-white font-display font-bold text-lg block leading-tight">Angkor</span>
                <span className="text-blue-400 text-xs block leading-tight">Computer Store</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-4">
              Your trusted destination for premium computers, components, and accessories in Cambodia. Quality products, competitive prices, expert service.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors" aria-label="Facebook">
                <Facebook size={18} className="text-white" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors" aria-label="Twitter">
                <Twitter size={18} className="text-white" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors" aria-label="Instagram">
                <Instagram size={18} className="text-white" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors" aria-label="YouTube">
                <Youtube size={18} className="text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link to={`/products?category=${cat.slug}`} className="hover:text-white transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/orders" className="hover:text-white transition-colors">Track Order</Link></li>
              <li><Link to="/wishlist" className="hover:text-white transition-colors">Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">Shopping Cart</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-blue-400 shrink-0 mt-0.5" />
                <span>123 Monivong Blvd, Phnom Penh, Cambodia</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-blue-400 shrink-0" />
                <span>+855 23 456 789</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-blue-400 shrink-0" />
                <span>info@angkorcomputer.com</span>
              </li>
            </ul>
            <div className="mt-4 text-xs">
              <p className="text-gray-500">Mon - Sat: 8:00 AM - 8:00 PM</p>
              <p className="text-gray-500">Sunday: 9:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-container py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Angkor Computer Store. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Warranty</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
