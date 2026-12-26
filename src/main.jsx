import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Heart, Menu as MenuIcon, Minus, Plus, ShoppingBag, Star, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './index.css'

gsap.registerPlugin(ScrollTrigger)

const cakes = [
  { id: 1, name: 'Strawberry milkshake', flavor: 'Vanilla · strawberry · cream', price: 54, image: '/images/cake-03.jpg', group: 'Dreamy', color: '#f6b5c2', tag: 'THE CUTE ONE' },
  { id: 2, name: 'Midnight chocolate', flavor: 'Cocoa · ganache · sea salt', price: 58, image: '/images/cake-05.jpg', group: 'Chocolate', color: '#8d6a5e', tag: 'MOODY & GOOD' },
  { id: 3, name: 'Pistachio garden', flavor: 'Pistachio · rose · berry', price: 62, image: '/images/cake-06.jpg', group: 'Garden', color: '#b8c99e', tag: 'NEW' },
  { id: 4, name: 'Berry cheesecake', flavor: 'Cheesecake · blueberry · biscuit', price: 52, image: '/images/cake-01.jpg', group: 'Cheesecake', color: '#9a88b2', tag: 'SOFT CENTRE' },
  { id: 5, name: 'Pink confetti', flavor: 'Vanilla · raspberry · sprinkles', price: 56, image: '/images/cake-02.jpg', group: 'Party', color: '#ef879f', tag: 'PARTY PROOF' },
  { id: 6, name: 'Honey cloud', flavor: 'Brown sugar · caramel · cream', price: 60, image: '/images/cake-03.jpg', group: 'Caramel', color: '#ddb46d', tag: 'GOLDEN' },
  { id: 7, name: 'Red velvet ribbon', flavor: 'Cocoa · cream cheese · vanilla', price: 50, image: '/images/cake-02.jpg', group: 'Classic', color: '#b94d58', tag: 'CLASSIC' },
  { id: 8, name: 'Lemon sunshine', flavor: 'Lemon · curd · vanilla cream', price: 49, image: '/images/cake-01.jpg', group: 'Zesty', color: '#e6ca72', tag: 'BRIGHT' },
  { id: 9, name: 'Black forest daydream', flavor: 'Chocolate · cherry · cream', price: 64, image: '/images/cake-04.jpg', group: 'Chocolate', color: '#623d44', tag: 'OLD SOUL' },
  { id: 10, name: 'Mango little star', flavor: 'Coconut · mango · passionfruit', price: 57, image: '/images/cake-03.jpg', group: 'Zesty', color: '#eca96a', tag: 'SUNNY' },
  { id: 11, name: 'Cookies & cream moon', flavor: 'Cocoa · cookie cream · crumb', price: 59, image: '/images/cake-04.jpg', group: 'Chocolate', color: '#ddd4c7', tag: 'CRUNCHY' },
  { id: 12, name: 'Lavender berry cloud', flavor: 'Vanilla · lavender · mixed berries', price: 63, image: '/images/cake-06.jpg', group: 'Garden', color: '#b09db9', tag: 'SEASONAL' },
]

const groups = ['All cakes', 'Dreamy', 'Chocolate', 'Garden', 'Cheesecake', 'Party', 'Caramel', 'Classic', 'Zesty']

function Header({ cartCount, onCart }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="topbar">
      <button className="menu-toggle" aria-label="Open navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <MenuIcon />}</button>
      <a className="wordmark" href="#top" aria-label="Sugar Bloom home">
        <span>SUGAR</span><b>✿</b><span>BLOOM</span>
      </a>
      <nav className={open ? 'nav-open' : ''}>
        <a href="#cakes" onClick={() => setOpen(false)}>Cake menu</a>
        <a href="#make" onClick={() => setOpen(false)}>Make your cake</a>
        <a href="#lookbook" onClick={() => setOpen(false)}>Cake crush</a>
        <a href="#story" onClick={() => setOpen(false)}>Our story</a>
      </nav>
      <button className="bag" onClick={onCart} aria-label={`Open basket with ${cartCount} items`}>
        <ShoppingBag size={17} /><span>My bag</span><b>{cartCount}</b>
      </button>
    </header>
  )
}

function Hero({ onBuilder }) {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <motion.span className="hero-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}>SMALL CAKES · BIG FEELINGS · MADE DAILY</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .25 }}>
          Have your cake.<br /><em>And adore it too.</em>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }}>
          Pretty little cakes, playful flavours, and one-of-one designs made to make an ordinary day feel wildly special.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .85 }}>
          <a className="primary-button" href="#make" onClick={onBuilder}>MAKE MY CAKE <ArrowRight size={17} /></a>
          <a className="text-button" href="#cakes">Explore the menu <span>↘</span></a>
        </motion.div>
      </div>
      <div className="hero-visual">
        <div className="hero-aura" />
        <motion.img className="hero-cake" src="/images/cake-06.jpg" alt="Pretty floral celebration cake with pastel piping" initial={{ scale: .88, rotate: 4, opacity: 0 }} animate={{ scale: 1, rotate: -2, opacity: 1, y: [0, -10, 0] }} transition={{ duration: 1, delay: .35, y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }} />
        <motion.span className="hero-doodle doodle-one" animate={{ y: [0, -9, 0], rotate: [-5, 3, -5] }} transition={{ duration: 3.5, repeat: Infinity }}>sweet thing!</motion.span>
        <motion.span className="hero-doodle doodle-two" animate={{ y: [0, 8, 0] }} transition={{ duration: 4, repeat: Infinity }}>✿</motion.span>
        <span className="round-seal">BAKED<br />WITH<br /><b>LOVE</b></span>
      </div>
      <div className="hero-foot"><span>CAKES FOR LITTLE MOMENTS & VERY BIG ONES</span><span>12 FLAVOURS · 4 SHAPES · 1,000 HAPPY DETAILS</span></div>
    </section>
  )
}

function Ribbon() {
  const words = 'A LITTLE LAYER OF JOY  ✿  BAKED TODAY  ✿  CUT WITH LOVE  ✿  '
  return <div className="ribbon"><div>{words}{words}</div></div>
}

function Story() {
  return (
    <section className="story" id="story">
      <div className="story-title">
        <span>01 — OUR WHOLE POINT</span>
        <h2>Life is sweeter<br />when it’s <em>personal.</em></h2>
      </div>
      <div className="story-grid">
        <motion.div className="story-photo photo-tall" whileHover={{ rotate: -1, scale: 1.01 }}>
          <img src="/images/cake-01.jpg" alt="A slice of berry and pistachio cake" />
          <span>your favourite slice</span>
        </motion.div>
        <div className="story-copy">
          <span className="tiny-flower">✿</span>
          <p>We make tiny celebrations feel enormous. Every sponge is baked fresh, every berry is placed by hand, and every cake gets to be a little bit extra.</p>
          <a href="#make">MEET YOUR FUTURE CAKE <ArrowRight size={15} /></a>
        </div>
        <motion.div className="story-photo photo-wide" whileHover={{ rotate: 1, scale: 1.01 }}>
          <img src="/images/cake-02.jpg" alt="A colourful sprinkle birthday cake" />
          <b>made by real hands</b>
        </motion.div>
      </div>
    </section>
  )
}

function CakeMaking() {
  const sectionRef = React.useRef(null)

  useEffect(() => {
    const context = gsap.context(() => {
      const assembly = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 35%',
          scrub: 0.8,
        },
      })
      assembly.fromTo('.assembly-base', { y: 150, rotate: -8, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 1 })
        .fromTo('.assembly-cream', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .7 }, '-=.25')
        .fromTo('.assembly-top', { y: -155, rotate: 9, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: .9 }, '-=.1')
        .fromTo('.assembly-berries', { y: -110, rotate: -20, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: .65 }, '-=.2')
        .fromTo('.assembly-drip', { scaleY: 0, transformOrigin: 'top', opacity: 0 }, { scaleY: 1, opacity: 1, duration: .7 }, '-=.1')
    }, sectionRef)
    return () => context.revert()
  }, [])

  return (
    <section className="cake-making" ref={sectionRef}>
      <div className="bake-copy motion-reveal">
        <span>02 — A LITTLE CAKE STORY</span>
        <h2>First the sponge.<br />Then the <em>magic.</em></h2>
        <p>Scroll slowly. We’re stacking soft vanilla sponge, a generous cloud of cream, and the berries that make it yours.</p>
        <span className="bake-scroll">KEEP GOING TO ADD THE GOOD STUFF ↓</span>
      </div>
      <div className="bake-scene" aria-label="A cake assembling layer by layer as you scroll">
        <div className="bake-sun" />
        <div className="assembly-cake">
          <div className="assembly-base"><span /></div>
          <div className="assembly-cream" />
          <div className="assembly-top"><span /></div>
          <div className="assembly-drip" />
          <div className="assembly-berries">🍓　🍒　🍓</div>
          <div className="assembly-candle">✦</div>
        </div>
        <span className="bake-sparkle sparkle-a">✳</span>
        <span className="bake-sparkle sparkle-b">✧</span>
        <span className="bake-script">made one<br />layer at a time</span>
      </div>
    </section>
  )
}

function CakeLookbook() {
  const looks = [
    { image: '/images/cake-06.jpg', title: 'The flower child', note: 'ruffles, petals & buttercream', shape: 'look-tall' },
    { image: '/images/cake-02.jpg', title: 'The birthday bestie', note: 'confetti for absolutely no reason', shape: 'look-square' },
    { image: '/images/cake-01.jpg', title: 'The berry sweet', note: 'a little tart, a lot of lovely', shape: 'look-tall' },
    { image: '/images/cake-05.jpg', title: 'The chocolate crush', note: 'extra ganache is always the answer', shape: 'look-square' },
    { image: '/images/cake-03.jpg', title: 'The caramel daydream', note: 'golden, gooey, gone too soon', shape: 'look-tall' },
    { image: '/images/cake-04.jpg', title: 'The midnight slice', note: 'for the dark chocolate people', shape: 'look-square' },
  ]
  return (
    <section className="cake-lookbook" id="lookbook">
      <div className="lookbook-heading motion-reveal">
        <div>        <span>04 — THE CAKE CRUSH LOOKBOOK</span><h2>Save room<br />for <em>pretty.</em></h2></div>
        <p>Six little cake crushes. Tap one, get inspired, then make it your own.</p>
      </div>
      <div className="lookbook-strip">
        {looks.map((look, index) => <motion.article className={`look-card ${look.shape}`} key={look.title} whileHover={{ y: -10, rotate: index % 2 ? 1 : -1 }} transition={{ type: 'spring', stiffness: 220, damping: 18 }}>
          <div className="look-image"><img src={look.image} alt={look.title} loading="lazy" /><span className="look-index">0{index + 1}</span></div>
          <h3>{look.title}</h3><p>{look.note}</p>
          <a href="#make">MAKE THIS YOURS <span>↗</span></a>
        </motion.article>)}
      </div>
      <a className="lookbook-cta" href="#make">DREAM IT. DESIGN IT. EAT IT. <ArrowRight size={16} /></a>
    </section>
  )
}

function CakeBuilder({ onAdd }) {
  const [shape, setShape] = useState('Round')
  const [flavor, setFlavor] = useState('Vanilla cloud')
  const [cream, setCream] = useState('Strawberry')
  const [size, setSize] = useState('Medium')
  const [toppers, setToppers] = useState(['Berry'])
  const [message, setMessage] = useState('You are so loved')
  const [style, setStyle] = useState('Daisy')

  const price = size === 'Tiny' ? 38 : size === 'Medium' ? 58 : size === 'Party' ? 82 : 115
  const base = useMemo(() => ({
    'Vanilla cloud': '#f1ddb0',
    'Chocolate': '#7f5546',
    'Red velvet': '#a94a50',
    'Pistachio': '#b0c39a',
    'Lemon': '#ead17a',
  }), [])
  const frosting = {
    'Strawberry': '#efaaa9',
    'Vanilla': '#fbebc9',
    'Chocolate': '#72504a',
    'Pistachio': '#b7c89c',
    'Blueberry': '#9f91ad',
  }[cream]

  const toggle = (item) => setToppers((current) => current.includes(item) ? current.filter((x) => x !== item) : [...current, item])

  const customCake = {
    id: 999,
    name: `Your ${shape} ${flavor} Cake`,
    flavor: `${flavor} · ${cream} cream · ${style} style`,
    price,
    image: '/images/cake-06.jpg',
    group: 'Custom',
    color: frosting,
    tag: 'MADE FOR YOU',
  }

  return (
    <section className="builder" id="make">
      <div className="builder-head">
        <span>03 — YOUR CAKE, YOUR RULES</span>
        <h2>Make a cake<br />that knows <em>you.</em></h2>
        <p>Pick every little thing. We’ll turn it into something delicious.</p>
      </div>
      <div className="builder-shell">
        <div className="cake-preview">
          <div className="preview-grid" />
          <motion.div className={`preview-cake shape-${shape.toLowerCase()}`} key={`${shape}-${cream}-${flavor}`} initial={{ scale: .82, y: 18, rotate: -3 }} animate={{ scale: 1, y: 0, rotate: 0 }}>
            {shape === 'Tiered' && <div className="mini-tier" style={{ background: frosting }} />}
            <div className="cake-body" style={{ background: frosting }}>
              <div className="cake-layer" style={{ background: base[flavor] }} />
              {style === 'Vintage piping' && <div className="pipings" />}
            </div>
            {style === 'Coquette bows' && <span className="top style-garnish">🎀　🎀</span>}
            {style === 'Daisy garden' && <span className="top style-garnish">🌼　🌸</span>}
            {style === 'Sprinkle party' && <span className="top style-garnish">✦ · ✧ · ✦</span>}
            {style === 'Minimal' && <span className="top style-garnish minimal-garnish">♡</span>}
            {toppers.includes('Berry') && <span className="top berry">🍓</span>}
            {toppers.includes('Cherry') && <span className="top cherry">🍒</span>}
            {toppers.includes('Flowers') && <span className="top flower">✿</span>}
            {toppers.includes('Candles') && <span className="top candle">┃  ┃  ┃</span>}
            {toppers.includes('Sprinkles') && <span className="top sprinkle">· ✦ · ✦ ·</span>}
            <span className="cake-message">{message}</span>
          </motion.div>
          <span className="preview-label">DREAMING OF:<br /><b>{flavor}</b></span>
        </div>
        <div className="builder-controls">
          <div className="control-step">
            <div className="step-number">01</div>
            <div className="step-content"><label>Choose a shape</label><div className="pills">{['Round','Heart','Square','Tiered'].map((item) => <button className={shape === item ? 'active' : ''} onClick={() => setShape(item)} key={item}>{item}</button>)}</div></div>
          </div>
          <div className="control-step">
            <div className="step-number">02</div>
            <div className="step-content"><label>Choose a sponge</label><div className="flavour-grid">{['Vanilla cloud','Chocolate','Red velvet','Pistachio','Lemon'].map((item) => <button className={flavor === item ? 'active' : ''} style={{ '--flavour': base[item] }} onClick={() => setFlavor(item)} key={item}><i />{item}</button>)}</div></div>
          </div>
          <div className="control-step">
            <div className="step-number">03</div>
            <div className="step-content"><label>Whipped cream colour</label><div className="cream-row">{Object.keys(frosting ? { 'Strawberry': '#efaaa9','Vanilla':'#fbebc9','Chocolate':'#72504a','Pistachio':'#b7c89c','Blueberry':'#9f91ad'} : {}).map((item) => <button aria-label={item} title={item} className={cream === item ? 'active' : ''} style={{ background: ({'Strawberry':'#efaaa9','Vanilla':'#fbebc9','Chocolate':'#72504a','Pistachio':'#b7c89c','Blueberry':'#9f91ad'})[item] }} onClick={() => setCream(item)} key={item} />)}</div></div>
          </div>
          <div className="control-step">
            <div className="step-number">04</div>
            <div className="step-content"><label>Pick your cake’s personality</label><div className="pills">{['Daisy garden','Coquette bows','Vintage piping','Sprinkle party','Minimal'].map((item) => <button className={style === item ? 'active' : ''} onClick={() => setStyle(item)} key={item}>{item}</button>)}</div></div>
          </div>
          <div className="control-step">
            <div className="step-number">05</div>
            <div className="step-content"><label>Add the little details</label><div className="pills">{['Berry','Cherry','Flowers','Candles','Sprinkles'].map((item) => <button className={toppers.includes(item) ? 'active' : ''} onClick={() => toggle(item)} key={item}>{item}</button>)}</div></div>
          </div>
          <div className="builder-final">
            <div className="size-row"><label>Size</label><div>{['Tiny','Medium','Party','Statement'].map((item) => <button className={size === item ? 'active' : ''} onClick={() => setSize(item)} key={item}>{item}</button>)}</div></div>
            <label className="message-row">Write on the cake<input value={message} maxLength={28} onChange={(event) => setMessage(event.target.value)} /></label>
            <button className="builder-buy" onClick={() => onAdd(customCake)}><span>ADD MY ONE & ONLY — ${price}</span><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Menu({ onAdd }) {
  const [group, setGroup] = useState('All cakes')
  const visible = group === 'All cakes' ? cakes : cakes.filter((cake) => cake.group === group)
  return (
    <section className="menu" id="cakes">
      <div className="menu-head">
        <div>        <span>05 — THE SWEET SHORTLIST</span><h2>Choose<br /><em>a favourite.</em></h2></div>
        <p>Every cake is baked in small batches and finished by hand.</p>
      </div>
      <div className="menu-filter">{groups.map((item) => <button className={group === item ? 'active' : ''} onClick={() => setGroup(item)} key={item}>{item}</button>)}</div>
      <motion.div className="cake-grid" layout>
        <AnimatePresence mode="popLayout">
          {visible.map((cake, index) => (
            <motion.article className={`cake-card card-${index % 4}`} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .95 }} key={cake.id}>
              <div className="cake-photo" style={{ '--accent': cake.color }}>
                <img src={cake.image} alt={cake.name} />
                <span className="cake-tag">{cake.tag}</span>
                <button className="cake-love" aria-label={`Save ${cake.name}`} onClick={(event) => event.currentTarget.classList.toggle('loved')}><Heart size={16} /></button>
              </div>
              <div className="cake-card-info"><div><h3>{cake.name}</h3><p>{cake.flavor}</p></div><strong>${cake.price}</strong></div>
              <button className="quick-add" onClick={() => onAdd(cake)}>ADD TO BAG <Plus size={16} /></button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

function Chat() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Hi! I’m Bloom. Tell me about the person or moment you’re celebrating.' }])
  const send = (event) => {
    event.preventDefault()
    if (!input.trim()) return
    setMessages((list) => [...list, { from: 'user', text: input }, { from: 'bot', text: 'Ooh, that deserves something pretty. Try vanilla cloud sponge, strawberry cream and a little berry garden on top.' }])
    setInput('')
  }
  return (
    <div className={`chat ${open ? 'open' : ''}`}>
      <AnimatePresence>{open && <motion.div className="chat-box" initial={{ opacity: 0, y: 15, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .96 }}>
        <div className="chat-head"><span><b>✿</b><div><strong>Bloom</strong><small>your cake helper · online</small></div></span><button onClick={() => setOpen(false)} aria-label="Close chat"><X size={16} /></button></div>
        <div className="chat-body">{messages.map((message, index) => <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className={message.from} key={index}>{message.text}</motion.div>)}</div>
        <form onSubmit={send}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Tell me the occasion..." /><button aria-label="Send"><ArrowRight size={16} /></button></form>
      </motion.div>}</AnimatePresence>
      <button className="chat-button" onClick={() => setOpen(!open)} aria-label="Chat with Bloom">{open ? <X /> : <><b>✿</b><span>Ask Bloom</span></>}</button>
    </div>
  )
}

function Love() {
  return (
    <section className="love">
      <div className="love-head"><span>06 — LOVE NOTES</span><h2>Good cake.<br /><em>Very good people.</em></h2></div>
      <div className="reviews">
        <article><div>{[1,2,3,4,5].map((star) => <Star key={star} size={14} fill="currentColor" />)}</div><p>“They turned my chaotic Pinterest board into the prettiest birthday cake. Everyone asked for the same slice.”</p><span>MAYA · BIRTHDAY CAKE</span></article>
        <article><div>{[1,2,3,4,5].map((star) => <Star key={star} size={14} fill="currentColor" />)}</div><p>“The custom builder is dangerously fun. My tiny wedding cake was completely, completely ours.”</p><span>JULES & REN · WEDDING CAKE</span></article>
        <article><div>{[1,2,3,4,5].map((star) => <Star key={star} size={14} fill="currentColor" />)}</div><p>“I came for a lemon cake and left with a new family tradition. Soft, fresh and not too sweet.”</p><span>THEO · SUNDAY REGULAR</span></article>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="footer-call">
        <span>07 — ONE LAST SLICE?</span>
        <h2>Stay for<br /><em>something sweet.</em></h2>
        <a href="#make">DESIGN A CAKE <ArrowRight size={17} /></a>
      </div>
      <div className="footer-bottom">
        <a className="footer-logo" href="#top">SUGAR <b>✿</b> BLOOM</a>
        <nav><a href="#cakes">Cake menu</a><a href="#make">Custom cake</a><a href="#story">Our story</a><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></nav>
        <div><span>Mon–Sun · 8am—7pm</span><span>128 Berry Lane, Brooklyn</span></div>
      </div>
      <p>© 2026 SUGAR BLOOM · GOOD THINGS, BAKED DAILY</p>
    </footer>
  )
}

function Cart({ items, close, change }) {
  const entries = Object.values(items)
  const total = entries.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return (
    <motion.div className="cart-shade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
      <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 260 }} onClick={(event) => event.stopPropagation()}>
        <div className="cart-head"><div><span>YOUR SWEET PICKS</span><h2>My bag <b>{entries.reduce((sum, item) => sum + item.quantity, 0)}</b></h2></div><button onClick={close} aria-label="Close bag"><X /></button></div>
        {entries.length ? <>
          <div className="cart-items">{entries.map((item) => <article key={item.id}><img src={item.image} alt="" /><div><h3>{item.name}</h3><p>{item.flavor}</p><div className="qty"><button onClick={() => change(item, -1)}><Minus size={12} /></button><b>{item.quantity}</b><button onClick={() => change(item, 1)}><Plus size={12} /></button></div></div><strong>${item.price * item.quantity}</strong></article>)}</div>
          <div className="cart-total"><span>Total</span><strong>${total}</strong></div>
          <button className="checkout" onClick={() => alert('Your cake order is ready to send to the kitchen!')}>SEND TO THE KITCHEN <ArrowRight size={16} /></button>
        </> : <div className="empty"><span>✿</span><h3>Your bag is waiting.</h3><p>Choose a cake, or make one that is completely yours.</p><button onClick={close}>EXPLORE CAKES</button></div>}
      </motion.aside>
    </motion.div>
  )
}

function App() {
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 850)
    return () => clearTimeout(timer)
  }, [])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => {
      gsap.utils.toArray('.story-title, .story-photo, .story-copy, .bake-copy, .lookbook-heading, .look-card, .builder-head, .builder-shell, .menu-head, .menu-filter, .cake-card, .love-head, .reviews article, .footer-call').forEach((element, index) => {
        gsap.fromTo(element, { y: 34, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: .8,
          delay: index % 3 * .06,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })
      gsap.to('.hero-aura', {
        scale: 1.08,
        rotate: 7,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.utils.toArray('.cake-photo img, .look-image img').forEach((image) => {
        gsap.fromTo(image, { yPercent: -5 }, {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: .6 },
        })
      })
    })
    return () => context.revert()
  }, [])
  const cartCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0)
  const add = (cake) => {
    setCart((current) => ({ ...current, [cake.id]: { ...cake, quantity: (current[cake.id]?.quantity || 0) + 1 } }))
    setCartOpen(true)
  }
  const change = (cake, amount) => setCart((current) => {
    const quantity = (current[cake.id]?.quantity || 0) + amount
    if (quantity <= 0) {
      const next = { ...current }
      delete next[cake.id]
      return next
    }
    return { ...current, [cake.id]: { ...cake, quantity } }
  })
  return (
    <>
      <div className={loading ? 'loader' : 'loader done'}><span>SUGAR <b>✿</b> BLOOM</span><i /></div>
      <Header cartCount={cartCount} onCart={() => setCartOpen(true)} />
      <main><Hero /><Ribbon /><Story /><CakeMaking /><CakeBuilder onAdd={add} /><CakeLookbook /><Menu onAdd={add} /><Love /><Footer /></main>
      <Chat />
      <AnimatePresence>{cartOpen && <Cart items={cart} close={() => setCartOpen(false)} change={change} />}</AnimatePresence>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
