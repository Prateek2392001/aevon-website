import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)
  const [activeImage, setActiveImage] = useState(product?.gallery[0] || '')
  useEffect(() => {
    document.title = product ? `${product.name} — AEVON` : 'Watch Not Found — AEVON'
    setActiveImage(product?.gallery[0] || '')
    window.scrollTo(0, 0)
  }, [product])

  if (!product) return <main className="not-found page"><p className="eyebrow">404</p><h1>Watch not found</h1><Link className="text-link" to="/collection">Back to Collection</Link></main>

  const related = products.filter((item) => item.id !== product.id).slice(0, 3)
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="page product-detail">
      <div className="detail-breadcrumb"><Link to="/collection"><ArrowLeft /> Back to Collection</Link></div>
      <section className="detail-grid">
        <motion.div className="detail-gallery" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <div className="detail-main-image"><img src={activeImage} alt={`${product.name} selected view`} /></div>
          <div className="detail-thumbnails">
            {product.gallery.map((image, index) => (
              <button type="button" key={image} className={activeImage === image ? 'active' : ''} onClick={() => setActiveImage(image)} aria-label={`View ${product.name} image ${index + 1}`}><img src={image} alt="" /></button>
            ))}
          </div>
        </motion.div>
        <motion.div className="detail-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-description">{product.detailedDescription}</p>
          <dl className="specifications">
            <div><dt>Case Material</dt><dd>{product.caseMaterial}</dd></div>
            <div><dt>Strap Material</dt><dd>{product.strapMaterial}</dd></div>
            <div><dt>Dial Color</dt><dd>{product.dialColor}</dd></div>
            <div><dt>Movement</dt><dd>{product.movement}</dd></div>
            <div><dt>Water Resistance</dt><dd>{product.waterResistance}</dd></div>
          </dl>
          <Link className="button button--light" to="/contact">Enquire About This Watch <ArrowUpRight /></Link>
        </motion.div>
      </section>
      <section className="section">
        <div className="section-heading"><div><p className="eyebrow">CONTINUE EXPLORING</p><h2>Related Timepieces</h2></div></div>
        <div className="product-grid product-grid--four">{related.map((item, index) => <ProductCard key={item.id} product={item} index={index} />)}</div>
      </section>
    </motion.main>
  )
}
