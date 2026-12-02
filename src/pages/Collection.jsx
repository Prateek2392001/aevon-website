import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const categories = ['All', 'Chronograph', 'Classic', 'Minimal', 'Sport', 'Limited']

export default function Collection() {
  const [category, setCategory] = useState('All')
  useEffect(() => {
    document.title = 'The Collection — AEVON'
  }, [])
  const filtered = category === 'All' ? products : products.filter((product) => product.category === category)

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="collection-page page">
      <section className="collection-header">
        <p className="eyebrow">AEVON WATCHES</p>
        <h1>THE AEVON COLLECTION</h1>
        <p>Designed to mark every moment beyond the ordinary.</p>
      </section>
      <section className="section collection-section">
        <div className="filters" aria-label="Filter watches by category">
          {categories.map((item) => (
            <button type="button" key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        <div className="collection-count">{filtered.length} {filtered.length === 1 ? 'timepiece' : 'timepieces'}</div>
        <motion.div layout className="product-grid product-grid--collection">
          {filtered.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </motion.div>
      </section>
    </motion.main>
  )
}
