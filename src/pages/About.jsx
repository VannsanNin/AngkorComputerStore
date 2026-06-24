import { motion } from 'framer-motion'
import { Target, Eye, Award, Users, TrendingUp, Heart } from 'lucide-react'
import SEO from '../components/common/SEO'

const coreValues = [
  {
    icon: Award,
    title: 'Quality First',
    description: 'We source only genuine, high-quality products from authorized distributors and trusted brands.',
  },
  {
    icon: Users,
    title: 'Customer Focus',
    description: 'Our customers are at the heart of everything we do. We listen, understand, and deliver.',
  },
  {
    icon: TrendingUp,
    title: 'Innovation',
    description: 'We stay ahead of technology trends to bring you the latest and best products available.',
  },
  {
    icon: Heart,
    title: 'Integrity',
    description: 'Honest pricing, transparent policies, and genuine commitment to your satisfaction.',
  },
]

const team = [
  {
    name: 'Sok Chantha',
    role: 'Founder & CEO',
    bio: 'With over 20 years in the tech industry, Chantha founded Angkor Computer Store with a vision to bring premium technology to Cambodia.',
    photo: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Lim Dara',
    role: 'Head of Operations',
    bio: 'Dara ensures smooth day-to-day operations and oversees our growing team of dedicated professionals.',
    photo: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Chan Vichea',
    role: 'Technical Director',
    bio: 'Vichea leads our technical team, bringing expertise in computer systems and customer support.',
    photo: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Kim Sopheap',
    role: 'Customer Relations',
    bio: 'Sopheap is dedicated to ensuring every customer has an exceptional experience with us.',
    photo: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
]

const stats = [
  { value: '15+', label: 'Years of Experience' },
  { value: '10K+', label: 'Happy Customers' },
  { value: '500+', label: 'Products' },
  { value: '15+', label: 'Top Brands' },
]

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Angkor Computer Store - Cambodia's premier destination for computers, laptops, and tech accessories."
        keywords="about angkor computer store, computer store Cambodia, tech company Phnom Penh"
      />

      {/* Hero */}
      <section className="relative bg-navy-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950"></div>
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
        <div className="section-container relative py-20 md:py-28 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-blue-600/20 text-blue-400 rounded-full text-sm font-medium mb-6 border border-blue-600/30">
              Our Story
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Powering Cambodia's <span className="text-blue-400">Digital Future</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              For over 15 years, Angkor Computer Store has been the trusted destination for premium technology products in Cambodia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company intro */}
      <section className="section-container py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Who We Are</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Founded in 2009, Angkor Computer Store began as a small shop in Phnom Penh with a big dream: to make premium technology accessible to everyone in Cambodia.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Today, we are one of the leading computer retailers in the country, offering a wide range of products from laptops and desktops to gaming gear and computer components. We partner with top global brands to bring you genuine products at competitive prices.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our team of tech enthusiasts is passionate about helping you find the right products for your needs, whether you are a student, professional, gamer, or business owner.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-blue-100 rounded-3xl blur-2xl opacity-50"></div>
            <img
              src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Angkor Computer Store team"
              className="relative rounded-2xl shadow-xl w-full"
            />
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-16">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card p-8"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Target className="text-blue-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-3">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower individuals and businesses in Cambodia with access to premium technology products, exceptional service, and expert guidance — making technology work for everyone.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card p-8"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="text-blue-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-3">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be Cambodia's most trusted and preferred technology retailer, known for quality products, outstanding customer service, and a commitment to driving the nation's digital transformation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="section-container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-navy-900 mb-2">Our Core Values</h2>
          <p className="text-gray-600">The principles that guide everything we do</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card p-6 text-center"
            >
              <div className="w-14 h-14 bg-navy-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <value.icon className="text-navy-700" size={28} />
              </div>
              <h3 className="font-bold text-navy-900 mb-2">{value.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-900 py-16">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">{stat.value}</p>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-navy-900 mb-2">Meet Our Team</h2>
          <p className="text-gray-600">The people behind Angkor Computer Store</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card overflow-hidden"
            >
              <div className="aspect-square overflow-hidden bg-gray-100">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-navy-900">{member.name}</h3>
                <p className="text-sm text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
