import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function About() {
  useEffect(() => {
    document.title = 'Our Story — AEVON'
  }, [])
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="page">
      <section className="page-hero page-hero--about">
        <img src="https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1800&q=88" alt="Luxury watch in a cinematic setting" />
        <div className="page-hero-overlay" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <p className="eyebrow">THE AEVON STORY</p>
          <h1>Designed for What<br />Comes Next.</h1>
        </motion.div>
      </section>
      <section className="editorial section">
        <p className="eyebrow">ABOUT AEVON</p>
        <h2>WE BELIEVE TIME SHOULD<br />MEAN SOMETHING.</h2>
        <p>Aevon is a contemporary watch house formed around a singular idea: that precision and emotion can exist in the same form. Our watches are made for those who move with purpose and measure life in moments worth remembering.</p>
      </section>
      {[
        ['Our Philosophy', '01', 'Precision becomes meaningful when it serves experience. Every proportion, finish and function is considered as part of a complete and purposeful whole.', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=88'],
        ['Our Design Language', '02', 'Clear lines, tactile surfaces and purposeful contrast define our visual identity. We remove what is unnecessary until only the essential remains.', 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1400&q=88'],
        ['Attention to Detail', '03', 'The dial, case and movement are developed as a unified object. Aevon celebrates subtle decisions that reveal themselves over time.', 'https://images.unsplash.com/photo-1495856458515-0637185db551?auto=format&fit=crop&w=1400&q=88'],
        ['Modern Individuality', '04', 'Our timepieces do not prescribe a role. They become part of your own, marking milestones, routines and the paths you choose to create.', 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=1400&q=88'],
      ].map(([title, number, copy, image], index) => (
        <section className={`editorial-row ${index % 2 ? 'editorial-row--reverse' : ''}`} key={title}>
          <motion.div className="editorial-row-image" initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}><img src={image} alt={`${title} — Aevon watchmaking`} /></motion.div>
          <motion.div className="editorial-row-copy" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span>{number}</span><p className="eyebrow">{title}</p><h2>{index === 0 ? 'PURPOSE IN EVERY DETAIL.' : index === 1 ? 'A QUIET, DISTINCTIVE LANGUAGE.' : index === 2 ? 'NOTHING IS INCIDENTAL.' : 'TIME, YOUR WAY.'}</h2><p>{copy}</p>
          </motion.div>
        </section>
      ))}
      <section className="final-cta"><p className="eyebrow">DISCOVER AEVON</p><h2>EXPRESS YOUR MOMENT.</h2><Link className="button button--light" to="/collection">Explore Collection <ArrowUpRight /></Link></section>
    </motion.main>
  )
}
