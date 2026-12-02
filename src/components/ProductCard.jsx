import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.article className="product-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08, duration: 0.65 }}>
      <Link to={`/watch/${product.id}`} aria-label={`View ${product.name}`}>
        <div className="product-image">
          <img src={product.mainImage} alt={`${product.name} luxury watch`} />
          <span className="product-view">View Watch <ArrowUpRight /></span>
        </div>
        <div className="product-info">
          <p className="eyebrow">{product.category}</p>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
      </Link>
    </motion.article>
  )
}
