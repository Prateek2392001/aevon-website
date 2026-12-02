import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import Marquee from '../components/Marquee'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const slides = [
  { name: 'AEVON CHRONOS', title: 'Precision in Motion', text: 'A bold chronograph shaped for decisive moments.', image: products[0].mainImage },
  { name: 'AEVON NOIR', title: 'The Art of Restraint', text: 'Dark minimalism distilled into an unmistakable silhouette.', image: products[1].mainImage },
  { name: 'AEVON MERIDIAN', title: 'Balance Beyond Time', text: 'Pure proportions, sculpted for the contemporary world.', image: products[2].mainImage },
  { name: 'AEVON ECLIPSE', title: 'Where Light Meets Shadow', text: 'Champagne-gold detail reveals itself through darkness.', image: products[3].mainImage },
]

export default function Home() {
  const [slide, setSlide] = useState(0)
  useEffect(() => {
    document.title = 'AEVON — Time Beyond Limits'
    const meta = document.querySelector('meta[name="description"]') || document.createElement('meta')
    meta.name = 'description'
    meta.content = 'Discover AEVON luxury watches: contemporary precision, craftsmanship and timeless design.'
    if (!meta.parentNode) document.head.appendChild(meta)
  }, [])
  useEffect(() => {
    const timer = setInterval(() => setSlide((value) => (value + 1) % slides.length), 6500)
    return () => clearInterval(timer)
  }, [])
  const move = (direction) => setSlide((value) => (value + direction + slides.length) % slides.length)

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <section className="hero-carousel" aria-label="Featured AEVON watches">
        <AnimatePresence mode="wait">
          <motion.div className="hero-slide" key={slide} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}>
            <img src={slides[slide].image} alt={`${slides[slide].name} watch`} />
            <div className="hero-overlay" />
            <motion.div className="hero-content" key={`copy-${slide}`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}>
              <p className="eyebrow">{slides[slide].name}</p>
              <h1>{slides[slide].title}</h1>
              <p className="hero-description">TIME BEYOND LIMITS</p>
              <p className="hero-text">{slides[slide].text}</p>
              <Link className="button button--light" to="/collection">Explore Collection <ArrowUpRight /></Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="hero-controls">
          <button type="button" aria-label="Previous slide" onClick={() => move(-1)}><ArrowLeft /></button>
          <div className="hero-dots">
            {slides.map((item, index) => <button key={item.name} type="button" className={slide === index ? 'active' : ''} aria-label={`Go to slide ${index + 1}`} onClick={() => setSlide(index)} />)}
          </div>
          <button type="button" aria-label="Next slide" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </section>

      <Marquee variant="text"><span>AEVON</span><i>•</i><span>TIME BEYOND LIMITS</span><i>•</i></Marquee>

      <section className="intro section">
        <p className="eyebrow">THE AEVON PHILOSOPHY</p>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>TIME IS MORE THAN A MOMENT.</motion.h2>
        <p className="intro-copy">At Aevon, every detail reflects a balance of precision, purpose and timeless design.</p>
      </section>

      <section className="section">
        <div className="section-heading"><div><p className="eyebrow">SIGNATURE PIECES</p><h2>Featured Collection</h2></div><Link className="text-link" to="/collection">View all watches <ArrowUpRight /></Link></div>
        <div className="product-grid product-grid--four">{products.slice(0, 4).map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
      </section>

      <section className="craftsmanship">
        <div className="craftsmanship-image"><img src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1600&q=88" alt="Aevon watch craftsmanship detail" /></div>
        <motion.div className="craftsmanship-copy" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <p className="eyebrow">THE MAKING OF AEVON</p>
          <h2>CRAFTED BEYOND TIME</h2>
          <p>From the first line drawn to the final polish, every Aevon watch is shaped through exacting precision and deliberate material selection.</p>
          <p>Our contemporary design language honours traditional watchmaking while expressing a distinctly modern individuality.</p>
          <Link className="text-link" to="/about">Discover our craft <ArrowUpRight /></Link>
        </motion.div>
      </section>

      <Marquee variant="image">
        <div className="marquee-images">
          {products.slice(0, 5).map((product) => <img key={product.id} src={product.mainImage} alt={`${product.name} in the Aevon collection`} />)}
        </div>
      </Marquee>

      <section className="philosophy section">
        {[['01', 'Precision', 'Measured to the smallest detail, driven by purpose in every component.'], ['02', 'Craftsmanship', 'Human judgment and technical mastery in a single considered expression.'], ['03', 'Timeless Design', 'A lasting visual language that exists beyond changing trends.']].map(([number, title, copy]) => (
          <motion.article key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span>{number}</span><h3>{title}</h3><p>{copy}</p>
          </motion.article>
        ))}
      </section>

      <section className="final-cta">
        <p className="eyebrow">THE COLLECTION</p>
        <h2>FIND YOUR MOMENT.</h2>
        <Link className="button button--light" to="/collection">Explore Collection <ArrowUpRight /></Link>
      </section>
    </motion.main>
  )
}
