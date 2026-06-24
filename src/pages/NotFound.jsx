import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowLeft } from 'lucide-react'
import SEO from '../components/common/SEO'

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you are looking for does not exist" />

      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center bg-gray-50 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <h1 className="text-8xl md:text-9xl font-bold text-navy-900 mb-4">404</h1>
          <h2 className="text-2xl font-bold text-navy-900 mb-3">Page Not Found</h2>
          <p className="text-gray-600 mb-8">
            Oops! The page you are looking for does not exist or has been moved. Let us help you find your way back.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="btn-primary">
              <Home size={18} /> Go Home
            </Link>
            <Link to="/products" className="btn-secondary">
              <ArrowLeft size={18} /> Browse Products
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  )
}
