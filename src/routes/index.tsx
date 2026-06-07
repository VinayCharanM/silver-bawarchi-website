import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

// ─── Data ────────────────────────────────────────────────────────────────────

const menuCategories = ['All', 'Indian', 'Chinese', 'Continental', 'Bakery', 'Beverages']

const menuItems = [
  // Indian
  { id: 1, name: 'Dum Biryani', category: 'Indian', price: 320, desc: 'Slow-cooked basmati rice layered with tender spiced meat, saffron, and caramelised onions', veg: false, popular: true },
  { id: 2, name: 'Butter Chicken', category: 'Indian', price: 290, desc: 'Charcoal-roasted chicken simmered in velvety tomato-cream gravy, finished with kasuri methi', veg: false, popular: true },
  { id: 3, name: 'Paneer Tikka Masala', category: 'Indian', price: 260, desc: 'Handmade cottage cheese in smoky tikka sauce with bell peppers and aromatic spices', veg: true, popular: false },
  { id: 4, name: 'Dal Makhani', category: 'Indian', price: 210, desc: 'Black lentils slow-simmered overnight with butter, cream, and whole spices', veg: true, popular: false },
  { id: 5, name: 'Haleem', category: 'Indian', price: 280, desc: 'Slow-cooked mutton and wheat porridge — a Hyderabadi signature', veg: false, popular: true },
  // Chinese
  { id: 6, name: 'Wok-Fried Noodles', category: 'Chinese', price: 220, desc: 'Hand-pulled noodles tossed in black bean sauce with seasonal vegetables and egg', veg: false, popular: false },
  { id: 7, name: 'Manchurian Gravy', category: 'Chinese', price: 230, desc: 'Crispy vegetable balls in a tangy, garlicky Indo-Chinese sauce', veg: true, popular: true },
  { id: 8, name: 'Hot & Sour Soup', category: 'Chinese', price: 140, desc: 'Rich broth with mushrooms, tofu, and bamboo shoots, finished with white pepper', veg: true, popular: false },
  // Continental
  { id: 9, name: 'Grilled Chicken Steak', category: 'Continental', price: 380, desc: 'Free-range chicken breast with herb butter, roasted vegetables, and peppercorn jus', veg: false, popular: false },
  { id: 10, name: 'Mushroom Risotto', category: 'Continental', price: 310, desc: 'Arborio rice with wild mushrooms, truffle oil, aged parmesan, and fresh herbs', veg: true, popular: false },
  // Bakery
  { id: 11, name: 'Bawarchi Special Cake', category: 'Bakery', price: 450, desc: 'Multi-layered sponge with Belgian chocolate ganache, fresh berries, and spun sugar', veg: true, popular: true },
  { id: 12, name: 'Osmania Biscuits', category: 'Bakery', price: 80, desc: 'Hyderabad\'s iconic buttery biscuit — crisp outside, melt-in-mouth inside', veg: true, popular: true },
  { id: 13, name: 'Mawa Croissant', category: 'Bakery', price: 120, desc: 'French laminated pastry filled with reduced milk solids and cardamom cream', veg: true, popular: false },
  // Beverages
  { id: 14, name: 'Irani Chai', category: 'Beverages', price: 60, desc: 'Strong brewed tea with thick simmered milk — the soul of Hyderabad in a cup', veg: true, popular: true },
  { id: 15, name: 'Rose Sharbat', category: 'Beverages', price: 90, desc: 'Chilled rose cordial with basil seeds, milk foam, and silver leaf', veg: true, popular: false },
]

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=75', alt: 'Restaurant dining hall', span: 'g-main' },
  { src: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=75', alt: 'Hyderabadi Biryani' },
  { src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=75', alt: 'Signature cake' },
  { src: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&q=75', alt: 'Indian curry spread' },
  { src: 'https://images.unsplash.com/photo-1594938298603-c8148c4b5bc4?w=600&q=75', alt: 'Bakery items' },
]

const chefs = [
  { name: 'Ustad Rashid Khan', role: 'Executive Chef', specialty: 'Hyderabadi & Mughlai', years: 28, img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=75' },
  { name: 'Sunita Reddamma', role: 'Pastry Chef', specialty: 'Artisan Baking & Confections', years: 14, img: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400&q=75' },
  { name: 'Chen Wei Liang', role: 'Wok Master', specialty: 'Indo-Chinese Cuisine', years: 19, img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=75' },
]

// ─── Components ───────────────────────────────────────────────────────────────

function DiamondDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div className="section-divider" style={{ color: dark ? 'var(--gold-pale)' : 'var(--gold)' }}>
      <span className="diamond-ornament" style={{ background: dark ? 'var(--gold-pale)' : 'var(--gold)' }} />
    </div>
  )
}

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.12 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Story', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Specialties', href: '#specialties' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reserve', href: '#reserve' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(26,18,8,0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(196,146,42,0.2)' : 'none',
      transition: 'all 0.5s ease',
      padding: scrolled ? '0.875rem 2.5rem' : '1.5rem 2.5rem',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a href="#" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{ fontFamily: 'Cinzel, serif', fontSize: '1.1rem', color: 'var(--gold-light)', letterSpacing: '0.15em' }}>
              SILVER BAWARCHI
            </span>
            <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.75rem', color: 'rgba(240,217,160,0.6)', letterSpacing: '0.3em', marginTop: 2 }}>
              RESTAURANT & BAKERS
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="hidden md:flex">
          {links.map(l => (
            <a key={l.label} href={l.href} className="nav-link">{l.label}</a>
          ))}
        </div>

        {/* Reserve CTA */}
        <a href="#reserve" className="btn-primary hidden md:inline-block" style={{ padding: '0.5rem 1.5rem', fontSize: '0.6rem' }}>
          Book a Table
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 5, padding: 4 }}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', width: 24, height: 1,
              background: 'var(--gold-light)',
              transform: menuOpen && i === 0 ? 'translateY(6px) rotate(45deg)' : menuOpen && i === 2 ? 'translateY(-6px) rotate(-45deg)' : menuOpen && i === 1 ? 'scaleX(0)' : 'none',
              transition: 'all 0.3s ease',
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(26,18,8,0.98)', padding: '1.5rem 2.5rem 2rem',
          borderTop: '1px solid rgba(196,146,42,0.2)',
          display: 'flex', flexDirection: 'column', gap: '1.25rem',
        }}>
          {links.map(l => (
            <a key={l.label} href={l.href} className="nav-link" onClick={() => setMenuOpen(false)}
              style={{ fontSize: '0.85rem' }}>{l.label}</a>
          ))}
        </div>
      )}
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      className="hero-bg noise-overlay"
      style={{
        position: 'relative', minHeight: '100svh',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        alignItems: 'flex-start', padding: '0 10vw',
      }}
    >
      {/* Top badge */}
      <div className="hero-badge animate-fade-in" style={{ marginBottom: '2.5rem', zIndex: 2 }}>
        <span className="diamond-ornament" style={{ width: 5, height: 5 }} />
        <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.58rem', letterSpacing: '0.3em', color: 'var(--gold-pale)' }}>
          ESTABLISHED 1998 · HYDERABAD
        </span>
        <span className="diamond-ornament" style={{ width: 5, height: 5 }} />
      </div>

      {/* Main heading */}
      <div style={{ zIndex: 2, maxWidth: 720 }}>
        <p className="section-label animate-fade-up delay-1" style={{ color: 'var(--gold-light)' }}>
          Multi Cuisine Restaurant & Bakers
        </p>
        <h1
          className="animate-fade-up delay-2"
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(3.2rem, 7vw, 6rem)',
            fontWeight: 300,
            color: 'var(--ivory)',
            lineHeight: 1.08,
            marginBottom: '0.25rem',
          }}
        >
          Silver
        </h1>
        <h1
          className="animate-fade-up delay-2"
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(3.2rem, 7vw, 6rem)',
            fontWeight: 600,
            fontStyle: 'italic',
            color: 'var(--gold-light)',
            lineHeight: 1.08,
            marginBottom: '1.5rem',
          }}
        >
          Bawarchi
        </h1>

        <div style={{ width: 60, height: 1, background: 'var(--gold)', marginBottom: '1.75rem' }} className="animate-fade-up delay-3" />

        <p
          className="animate-fade-up delay-3"
          style={{
            fontFamily: 'Jost, sans-serif',
            fontSize: '1.05rem',
            fontWeight: 300,
            color: 'rgba(247,240,227,0.75)',
            lineHeight: 1.75,
            letterSpacing: '0.02em',
            marginBottom: '2.5rem',
            maxWidth: 480,
          }}
        >
          Where the soul of Hyderabad meets the world's finest flavours.
          Crafting extraordinary meals and artisan baked goods
          for over two and a half decades.
        </p>

        <div className="animate-fade-up delay-4" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#menu" className="btn-primary">Explore Menu</a>
          <a href="#reserve" className="btn-outline">Reserve a Table</a>
        </div>
      </div>

      {/* Floating stats */}
      <div
        className="animate-fade-up delay-5"
        style={{
          position: 'absolute', bottom: '4rem', right: '10vw',
          display: 'flex', gap: '2.5rem', zIndex: 2,
        }}
      >
        {[
          { num: '26+', label: 'Years of Excellence' },
          { num: '140+', label: 'Dishes on Menu' },
          { num: '4.8', label: 'Rating on Zomato' },
        ].map(s => (
          <div key={s.label} style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 600, color: 'var(--gold-light)' }}>{s.num}</div>
            <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(240,217,160,0.5)', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, zIndex: 2,
        }}
      >
        <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(240,217,160,0.4)' }}>SCROLL</span>
        <div style={{
          width: 1, height: 48,
          background: 'linear-gradient(180deg, rgba(196,146,42,0.6), transparent)',
          animation: 'fadeIn 2s ease infinite alternate',
        }} />
      </div>
    </section>
  )
}

// ─── About ────────────────────────────────────────────────────────────────────

function About() {
  const { ref, visible } = useScrollReveal()
  return (
    <section id="about" style={{ padding: '7rem 10vw', background: 'var(--white)' }}>
      <div ref={ref} style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}
        className="grid-cols-1 md:grid-cols-2">
        {/* Left — image cluster */}
        <div style={{ position: 'relative' }} className={visible ? 'animate-fade-up' : ''}>
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=75"
            alt="Restaurant interior"
            style={{
              width: '75%', aspectRatio: '4/5', objectFit: 'cover',
              filter: 'brightness(0.95) saturate(0.9)',
            }}
          />
          <div style={{
            position: 'absolute', bottom: -40, right: 0,
            width: '48%', aspectRatio: '1',
            background: 'var(--burgundy)',
            padding: '2rem',
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
          }}>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '3rem', fontWeight: 600, color: 'var(--gold-light)', lineHeight: 1 }}>1998</div>
            <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.55rem', letterSpacing: '0.25em', color: 'var(--ivory-warm)', marginTop: 8, textAlign: 'center' }}>
              YEAR<br />ESTABLISHED
            </div>
            <div style={{ width: 30, height: 1, background: 'var(--gold)', margin: '0.75rem auto 0' }} />
          </div>
        </div>

        {/* Right — text */}
        <div className={visible ? 'animate-fade-up delay-2' : ''}>
          <p className="section-label">Our Story</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.2rem, 3.5vw, 3rem)', fontWeight: 400, lineHeight: 1.2, marginBottom: '1.25rem', color: 'var(--charcoal)' }}>
            A Legacy of Flavour<br />
            <em style={{ fontStyle: 'italic', color: 'var(--burgundy-light)' }}>Born in Hyderabad</em>
          </h2>
          <DiamondDivider />
          <p style={{ color: 'var(--charcoal-mid)', lineHeight: 1.9, marginBottom: '1.25rem', fontSize: '0.95rem' }}>
            Silver Bawarchi was born from a single conviction: that food cooked with love and served with grace can change a day, even a life. Founded in 1998 in the heart of Hyderabad's old city, we began as a small eatery celebrated for Ustad Rashid's legendary Dum Biryani.
          </p>
          <p style={{ color: 'var(--charcoal-mid)', lineHeight: 1.9, marginBottom: '2.5rem', fontSize: '0.95rem' }}>
            Over the decades, we have grown into a destination — spanning Indian, Chinese, and Continental kitchens under one roof, with an artisan bakery attached. Yet our compass remains unchanged: every dish must honour its origin, and every guest must leave happier than they arrived.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
            {[
              { icon: '⚑', label: 'Family-owned', desc: 'Three generations, one kitchen' },
              { icon: '◈', label: 'Halal Certified', desc: 'All meats rigorously certified' },
              { icon: '◉', label: 'Farm to Table', desc: 'Produce sourced locally daily' },
              { icon: '◆', label: 'Award Winning', desc: 'Best Biryani, Hyderabad 2023' },
            ].map(f => (
              <div key={f.label} style={{ display: 'flex', gap: '0.875rem', alignItems: 'flex-start' }}>
                <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: 'var(--gold)', marginTop: 2 }}>{f.icon}</span>
                <div>
                  <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.1em', color: 'var(--charcoal)', marginBottom: 3 }}>{f.label}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--charcoal-mid)' }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <a href="#reserve" className="btn-primary">Dine with Us</a>
        </div>
      </div>
    </section>
  )
}

// ─── Menu ─────────────────────────────────────────────────────────────────────

function Menu() {
  const [activeCategory, setActiveCategory] = useState('All')
  const { ref, visible } = useScrollReveal()

  const filtered = activeCategory === 'All' ? menuItems : menuItems.filter(i => i.category === activeCategory)

  return (
    <section id="menu" style={{ padding: '7rem 10vw', background: 'var(--ivory)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '3.5rem' }} className={visible ? 'animate-fade-up' : ''}>
          <p className="section-label">What We Serve</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 400, color: 'var(--charcoal)', marginBottom: '0.5rem' }}>
            The Menu
          </h2>
          <DiamondDivider />
          <p style={{ color: 'var(--charcoal-mid)', maxWidth: 500, margin: '0 auto', fontSize: '0.9rem', lineHeight: 1.8 }}>
            Curated across five distinct kitchens, each dish a study in its tradition — and an invitation to explore.
          </p>
        </div>

        {/* Category tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '3rem' }}>
          {menuCategories.map(cat => (
            <button
              key={cat}
              className={`cat-tab ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {filtered.map((item, i) => (
            <div
              key={item.id}
              className="menu-card"
              style={{
                padding: '1.75rem 2rem',
                animationDelay: `${i * 0.06}s`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.875rem' }}>
                <div style={{ flex: 1, paddingRight: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', fontWeight: 600, color: 'var(--charcoal)' }}>
                      {item.name}
                    </h3>
                    {item.popular && (
                      <span style={{
                        fontFamily: 'Cinzel, serif', fontSize: '0.45rem', letterSpacing: '0.15em',
                        background: 'var(--burgundy)', color: 'var(--gold-pale)',
                        padding: '0.2rem 0.5rem', textTransform: 'uppercase',
                      }}>
                        Popular
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <div style={{
                      width: 10, height: 10, border: `1.5px solid ${item.veg ? '#2E7D32' : '#B71C1C'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      <div style={{ width: 5, height: 5, borderRadius: '50%', background: item.veg ? '#2E7D32' : '#B71C1C' }} />
                    </div>
                    <span style={{ fontSize: '0.68rem', color: item.veg ? '#2E7D32' : '#B71C1C', letterSpacing: '0.05em' }}>
                      {item.veg ? 'Vegetarian' : 'Non-Veg'}
                    </span>
                  </div>
                </div>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.35rem', fontWeight: 600, color: 'var(--burgundy)', flexShrink: 0 }}>
                  ₹{item.price}
                </div>
              </div>
              <div style={{ width: '100%', height: 1, background: 'linear-gradient(90deg, var(--ivory-warm), transparent)', marginBottom: '0.875rem' }} />
              <p style={{ fontSize: '0.82rem', color: 'var(--charcoal-mid)', lineHeight: 1.7 }}>{item.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: 'var(--charcoal-mid)', marginBottom: '1.25rem', fontSize: '1rem' }}>
            Full menu available at the restaurant. Seasonal and festive specials updated regularly.
          </p>
          <a href="#reserve" className="btn-primary">Reserve to Explore</a>
        </div>
      </div>
    </section>
  )
}

// ─── Specialties ──────────────────────────────────────────────────────────────

function Specialties() {
  const { ref, visible } = useScrollReveal()

  const specials = [
    {
      title: 'Hyderabadi Dum Biryani',
      tag: 'Signature · Indian',
      desc: 'The dish that built our name. 26 years of the same recipe, the same patience, the same fire.',
      img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=75',
    },
    {
      title: 'Bawarchi Celebration Cake',
      tag: 'House Specialty · Bakery',
      desc: 'Seven layers of flavour, crafted to order. Custom to every occasion, impossible to forget.',
      img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=75',
    },
    {
      title: 'Irani Chai & Osmania',
      tag: 'Heritage · Beverage',
      desc: 'The ritual that begins every meal. Simmered milk tea served with Hyderabad\'s beloved butter biscuit.',
      img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=75',
    },
  ]

  return (
    <section
      id="specialties"
      style={{
        padding: '7rem 10vw',
        background: 'var(--charcoal)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(196,146,42,0.06) 1px, transparent 0)',
        backgroundSize: '32px 32px',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '4rem' }} className={visible ? 'animate-fade-up' : ''}>
          <p className="section-label" style={{ color: 'var(--gold)' }}>Not to Be Missed</p>
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
            fontWeight: 400, color: 'var(--ivory)',
            marginBottom: '0.5rem',
          }}>
            House Specialties
          </h2>
          <DiamondDivider dark />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}
          className="grid-cols-1 sm:grid-cols-3">
          {specials.map((s, i) => (
            <div key={s.title} className="special-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <img src={s.img} alt={s.title} />
              <div className="overlay">
                <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.55rem', letterSpacing: '0.25em', color: 'var(--gold)', marginBottom: '0.75rem', display: 'block' }}>
                  {s.tag}
                </span>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 600, color: 'var(--ivory)', lineHeight: 1.2, marginBottom: '0.75rem' }}>
                  {s.title}
                </h3>
                <div style={{ width: 30, height: 1, background: 'var(--gold)', marginBottom: '0.75rem' }} />
                <p style={{ fontSize: '0.8rem', color: 'rgba(247,240,227,0.7)', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Gallery ──────────────────────────────────────────────────────────────────

function Gallery() {
  const { ref, visible } = useScrollReveal()
  return (
    <section id="gallery" style={{ padding: '7rem 10vw', background: 'var(--white)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div ref={ref} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1.5rem' }}
          className={visible ? 'animate-fade-up' : ''}>
          <div>
            <p className="section-label">Moments at Silver Bawarchi</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 400, color: 'var(--charcoal)' }}>
              A Glimpse Within
            </h2>
          </div>
          <p style={{ maxWidth: 300, fontSize: '0.85rem', color: 'var(--charcoal-mid)', lineHeight: 1.8, textAlign: 'right' }}>
            From intimate dinners to joyful celebrations — every corner of Silver Bawarchi holds a story.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((img, i) => (
            <div key={i} className={img.span || ''} style={{ overflow: 'hidden', position: 'relative' }}>
              <img
                src={img.src}
                alt={img.alt}
                style={{
                  width: '100%', height: '100%', objectFit: 'cover',
                  transition: 'transform 0.7s ease, filter 0.4s ease',
                  filter: 'brightness(0.9) saturate(0.85)',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget
                  el.style.transform = 'scale(1.06)'
                  el.style.filter = 'brightness(1) saturate(1.1)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget
                  el.style.transform = 'scale(1)'
                  el.style.filter = 'brightness(0.9) saturate(0.85)'
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Chefs ────────────────────────────────────────────────────────────────────

function Chefs() {
  const { ref, visible } = useScrollReveal()
  return (
    <section style={{ padding: '6rem 10vw', background: 'var(--ivory)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '3.5rem' }} className={visible ? 'animate-fade-up' : ''}>
          <p className="section-label">The Hands That Cook</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 400, color: 'var(--charcoal)' }}>
            Meet Our Chefs
          </h2>
          <DiamondDivider />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}
          className="grid-cols-1 sm:grid-cols-3">
          {chefs.map((chef, i) => (
            <div key={chef.name} style={{ textAlign: 'center', animationDelay: `${i * 0.15}s` }}>
              <div style={{
                width: 180, height: 180, margin: '0 auto 1.5rem',
                borderRadius: '50%', overflow: 'hidden',
                border: '3px solid var(--ivory-warm)',
                boxShadow: '0 0 0 6px var(--ivory), 0 0 0 7px var(--gold-pale)',
              }}>
                <img src={chef.img} alt={chef.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.3rem', fontWeight: 600, color: 'var(--charcoal)', marginBottom: '0.25rem' }}>
                {chef.name}
              </h3>
              <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.58rem', letterSpacing: '0.2em', color: 'var(--gold)', marginBottom: '0.5rem' }}>
                {chef.role}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--charcoal-mid)', marginBottom: '0.25rem' }}>{chef.specialty}</div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '0.85rem', color: 'var(--burgundy-light)' }}>
                {chef.years} years experience
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Reservation ──────────────────────────────────────────────────────────────

function Reservation() {
  const { ref, visible } = useScrollReveal()
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', guests: '', occasion: '' })
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate API call
    setTimeout(() => setStatus('success'), 600)
  }

  return (
    <section
      id="reserve"
      style={{
        padding: '7rem 10vw',
        background: `
          linear-gradient(135deg, rgba(45,9,16,0.96) 0%, rgba(74,14,26,0.93) 100%),
          url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=70') center/cover no-repeat
        `,
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}
        className="grid-cols-1 md:grid-cols-2">
        {/* Left */}
        <div ref={ref} className={visible ? 'animate-fade-up' : ''}>
          <p className="section-label" style={{ color: 'var(--gold)' }}>Come, Sit, Stay</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 400, color: 'var(--ivory)', lineHeight: 1.2, marginBottom: '1.5rem' }}>
            Reserve Your<br /><em style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>Evening</em>
          </h2>
          <DiamondDivider dark />
          <p style={{ color: 'rgba(247,240,227,0.7)', lineHeight: 1.9, fontSize: '0.9rem', marginBottom: '2.5rem' }}>
            Whether it's a quiet dinner for two, a family feast, or a grand celebration — our team will ensure your table is set perfectly. We take reservations for lunch and dinner, with private dining available for groups of 10 or more.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { icon: '◎', label: 'Hours', val: 'Mon–Sun: 11:00 AM – 11:00 PM' },
              { icon: '◉', label: 'Phone', val: '+91 40 2345 6789' },
              { icon: '◈', label: 'Email', val: 'reservations@silverbawarchi.in' },
            ].map(c => (
              <div key={c.label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--gold)', fontSize: '1rem', marginTop: 1 }}>{c.icon}</span>
                <div>
                  <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.58rem', letterSpacing: '0.2em', color: 'var(--gold-pale)', marginBottom: 2 }}>{c.label}</div>
                  <div style={{ color: 'rgba(247,240,227,0.75)', fontSize: '0.875rem' }}>{c.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div style={{
          background: 'rgba(26,18,8,0.6)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(196,146,42,0.25)',
          padding: '2.5rem 2rem',
        }}>
          {status === 'success' ? (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '3rem', color: 'var(--gold-light)', marginBottom: '1rem' }}>✦</div>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', color: 'var(--ivory)', marginBottom: '0.75rem' }}>Reservation Received</h3>
              <p style={{ color: 'rgba(247,240,227,0.6)', fontSize: '0.85rem', lineHeight: 1.8 }}>
                Thank you, {form.name || 'dear guest'}. We'll confirm your table within 30 minutes. We look forward to welcoming you.
              </p>
              <button onClick={() => { setStatus('idle'); setForm({ name: '', phone: '', date: '', time: '', guests: '', occasion: '' }) }}
                className="btn-outline" style={{ marginTop: '2rem' }}>
                Make Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.35rem', color: 'var(--gold-light)', marginBottom: '2rem', letterSpacing: '0.05em' }}>
                Table Reservation
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.5rem' }}>
                {[
                  { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name', col: 2 },
                  { key: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 98765 43210' },
                  { key: 'guests', label: 'Guests', type: 'number', placeholder: '2' },
                  { key: 'date', label: 'Date', type: 'date', placeholder: '' },
                  { key: 'time', label: 'Time', type: 'time', placeholder: '' },
                  { key: 'occasion', label: 'Occasion (optional)', type: 'text', placeholder: 'Birthday, Anniversary…', col: 2 },
                ].map(f => (
                  <div key={f.key} style={{ marginBottom: '1.5rem', gridColumn: (f as any).col === 2 ? 'span 2' : undefined }}>
                    <label style={{ fontFamily: 'Cinzel, serif', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'var(--gold-pale)', display: 'block', marginBottom: '0.25rem' }}>
                      {f.label}
                    </label>
                    <input
                      className="form-input"
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form]}
                      onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                      required={f.key !== 'occasion'}
                      style={{ colorScheme: 'dark' }}
                    />
                  </div>
                ))}
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                Confirm Reservation
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function Contact() {
  const { ref, visible } = useScrollReveal()
  return (
    <section id="contact" style={{ padding: '6rem 10vw', background: 'var(--charcoal)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }} ref={ref}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginBottom: '4rem' }}
          className={`grid-cols-1 md:grid-cols-2 ${visible ? 'animate-fade-up' : ''}`}>
          <div>
            <p className="section-label" style={{ color: 'var(--gold)' }}>Find Us</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 400, color: 'var(--ivory)', marginBottom: '1.5rem' }}>
              Come Visit Us
            </h2>
            <div style={{ width: 40, height: 1, background: 'var(--gold)', marginBottom: '1.5rem' }} />
            <p style={{ color: 'rgba(247,240,227,0.65)', lineHeight: 1.9, fontSize: '0.9rem', marginBottom: '2rem' }}>
              Located in the vibrant Banjara Hills neighbourhood, Silver Bawarchi is easily accessible from all parts of Hyderabad. Ample parking available on premises.
            </p>
            <div style={{ color: 'rgba(247,240,227,0.75)', fontSize: '0.9rem', lineHeight: 2 }}>
              <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--gold)', marginBottom: '0.25rem' }}>ADDRESS</div>
              <div>Plot No. 42, Road No. 12</div>
              <div>Banjara Hills, Hyderabad</div>
              <div>Telangana — 500 034</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--gold)', marginBottom: '0.5rem' }}>HOURS</div>
              {[
                { day: 'Monday – Thursday', time: '11:00 AM – 10:30 PM' },
                { day: 'Friday – Sunday', time: '11:00 AM – 11:00 PM' },
                { day: 'Bakery Counter', time: '8:00 AM – 9:00 PM' },
              ].map(h => (
                <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(247,240,227,0.7)', fontSize: '0.85rem', padding: '0.5rem 0', borderBottom: '1px solid rgba(196,146,42,0.1)' }}>
                  <span>{h.day}</span>
                  <span style={{ color: 'var(--gold-light)' }}>{h.time}</span>
                </div>
              ))}
            </div>

            <div>
              <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--gold)', marginBottom: '0.75rem' }}>FOLLOW US</div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {['Instagram', 'Facebook', 'Zomato', 'Swiggy'].map(s => (
                  <span key={s} style={{
                    fontFamily: 'Cinzel, serif', fontSize: '0.55rem', letterSpacing: '0.15em',
                    color: 'rgba(247,240,227,0.5)', borderBottom: '1px solid rgba(196,146,42,0.3)',
                    paddingBottom: 2, cursor: 'pointer', transition: 'color 0.3s ease',
                  }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold-light)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(247,240,227,0.5)')}
                  >{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Map placeholder */}
        <div style={{
          width: '100%', height: 300,
          background: 'rgba(74,14,26,0.4)',
          border: '1px solid rgba(196,146,42,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(196,146,42,0.08) 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }} />
          <div style={{ textAlign: 'center', zIndex: 1 }}>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', color: 'var(--gold)', marginBottom: '0.5rem' }}>◎</div>
            <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.6rem', letterSpacing: '0.25em', color: 'var(--gold-pale)' }}>BANJARA HILLS · HYDERABAD</div>
            <div style={{ color: 'rgba(247,240,227,0.4)', fontSize: '0.78rem', marginTop: '0.5rem' }}>17.4126° N, 78.4437° E</div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer style={{
      background: 'var(--burgundy-deep)',
      padding: '2rem 10vw',
      borderTop: '1px solid rgba(196,146,42,0.2)',
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
      }}>
        <div>
          <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.85rem', color: 'var(--gold-light)', letterSpacing: '0.15em' }}>
            SILVER BAWARCHI
          </div>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.7rem', color: 'rgba(240,217,160,0.45)', letterSpacing: '0.25em', marginTop: 2 }}>
            RESTAURANT & BAKERS · HYDERABAD
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <span className="diamond-ornament" style={{ width: 4, height: 4, background: 'var(--gold)', opacity: 0.5 }} />
          <span style={{ fontSize: '0.72rem', color: 'rgba(247,240,227,0.3)', fontFamily: 'Jost, sans-serif' }}>
            © 2024 Silver Bawarchi. All rights reserved.
          </span>
          <span className="diamond-ornament" style={{ width: 4, height: 4, background: 'var(--gold)', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {['Privacy', 'Terms', 'Contact'].map(l => (
            <span key={l} style={{
              fontFamily: 'Cinzel, serif', fontSize: '0.55rem', letterSpacing: '0.15em',
              color: 'rgba(247,240,227,0.4)', cursor: 'pointer', transition: 'color 0.3s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold-light)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(247,240,227,0.4)')}
            >{l}</span>
          ))}
        </div>
      </div>
    </footer>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Specialties />
      <Gallery />
      <Chefs />
      <Reservation />
      <Contact />
      <Footer />
    </>
  )
}
