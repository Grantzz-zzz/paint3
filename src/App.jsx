import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDownRight, ArrowRight, BadgeCheck, Building2, Check, ChevronLeft,
  ChevronRight, ClipboardCheck, Clock3, Factory, GraduationCap, HardHat,
  HeartHandshake, Home, Hotel, Layers3, Mail, MapPin, Menu, MessageCircle,
  PaintRoller, Phone, Quote, ShieldCheck, ShoppingBag, Sparkles, Stethoscope,
  Store, Users, X
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const asset = (name) => `${import.meta.env.BASE_URL}images/${name}`

const sections = [
  { id: 'home', label: 'Home', color: '#7A2020' },
  { id: 'services', label: 'Services', color: '#D6A21E' },
  { id: 'process', label: 'Process', color: '#C6612F' },
  { id: 'why-us', label: 'Why us', color: '#1F4A33' },
  { id: 'industries', label: 'Industries', color: '#2E5C63' },
  { id: 'work', label: 'Our work', color: '#7A2020' },
  { id: 'reviews', label: 'Reviews', color: '#D6A21E' },
  { id: 'areas', label: 'Areas', color: '#1F4A33' },
  { id: 'contact', label: 'Free quote', color: '#C6612F' }
]

const splats = [
  'M48 7c8 7 5 16 15 17 11 2 25-7 30 2 5 9-11 15-9 24 2 8 17 12 11 21-7 9-20-2-29 4-10 7-8 23-20 22-12-1-10-18-20-22-10-4-25 7-29-3-4-10 10-16 13-24 2-8-5-17 4-22 9-5 16 8 24 4 8-4 8-18 18-19 10-1 10 13 18 18Z',
  'M50 5c12 1 10 16 20 19 10 3 24-5 28 5 4 11-13 14-12 24 1 11 17 13 12 24-5 10-21 1-28 9-8 8-2 24-14 27-12 3-16-15-27-16-11-1-24 11-31 2-8-9 9-18 8-29-1-10-18-13-15-24 3-11 20-6 27-14 6-8-1-21 11-25 11-4 16 11 25 12Z',
  'M46 8c10-6 15 12 25 11 10-1 18-12 27-6 9 7-3 20 2 29 5 9 22 8 21 19-1 11-18 11-23 20-5 9 5 23-5 29-10 6-20-9-30-7-10 2-16 17-27 13-11-4-4-21-13-27-9-6-24 3-31-6-7-9 8-18 9-28 2-10-12-20-5-27 7-7 19 4 29 2 10-2 12-18 22-24Z'
]

function Splashable({ children, className = '', splash = '#D6A21E', as = 'button', ...props }) {
  const Tag = motion[as] || motion.button
  const [burst, setBurst] = useState(null)
  const reduced = useReducedMotion()
  const fire = (e) => {
    if (!reduced) setBurst({ key: Date.now(), path: splats[Math.floor(Math.random() * splats.length)] })
    props.onMouseEnter?.(e)
  }
  const cleanProps = { ...props }; delete cleanProps.onMouseEnter
  return (
    <Tag className={`relative isolate overflow-hidden ${className}`} onMouseEnter={fire} whileTap={reduced ? {} : { scale: .98 }} {...cleanProps}>
      <AnimatePresence>{burst && (
        <motion.svg key={burst.key} viewBox="0 0 100 100" aria-hidden="true" className="pointer-events-none absolute -inset-1 z-[-1] h-[115%] w-[115%]"
          initial={{ opacity: 0, scale: .25, rotate: -15 }} animate={{ opacity: .32, scale: 1.35, rotate: 8 }} exit={{ opacity: 0, scale: 1.6 }} transition={{ duration: .36 }} onAnimationComplete={() => setBurst(null)}>
          <path d={burst.path} fill={splash} />
        </motion.svg>
      )}</AnimatePresence>
      {children}
    </Tag>
  )
}

function BrushEdge({ fill = '#FBF8F3', flip = false }) {
  return <div className={`pointer-events-none absolute -bottom-[1px] left-0 z-10 h-10 w-full md:h-16 ${flip ? 'scale-x-[-1]' : ''}`}>
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-full w-full"><path fill={fill} d="M0 33C174 63 282 8 474 31c184 22 316 44 492 15 178-30 309-31 474-5v39H0Z" /></svg>
  </div>
}

function SectionHeading({ eyebrow, title, body, light = false, align = 'left' }) {
  return <div className={`reveal max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
    <p className={`mb-3 text-xs font-extrabold uppercase tracking-[.24em] ${light ? 'text-gold' : 'text-maroon'}`}>{eyebrow}</p>
    <h2 className={`display text-4xl leading-[.98] sm:text-5xl lg:text-6xl ${light ? 'text-primer' : 'text-ink'}`}>{title}</h2>
    {body && <p className={`mt-5 max-w-2xl text-base leading-7 ${light ? 'text-cream/80' : 'text-ink/65'} ${align === 'center' ? 'mx-auto' : ''}`}>{body}</p>}
  </div>
}

function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [active])
  return <motion.header initial={{ y: 0 }} animate={{ y: 0 }} className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-primer/95 shadow-sm backdrop-blur-xl">
    <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-4 px-4 sm:px-6">
      <a href="#home" aria-label="Superior Plus Painting home" className="shrink-0">
        <img src={asset('superior-plus-logo.jpeg')} alt="Superior Plus Painting & Remodeling" className="h-12 w-[180px] object-contain object-left sm:w-[210px]" />
      </a>
      <nav aria-label="Main navigation" className="hide-scrollbar ml-auto hidden items-center gap-1.5 overflow-x-auto lg:flex">
        {sections.map(s => <a key={s.id} href={`#${s.id}`} className={`group flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-bold uppercase tracking-wide transition ${active === s.id ? 'bg-ink text-primer shadow-md' : 'text-ink/60 hover:bg-cream hover:text-ink'}`}>
          <span className={`h-2.5 w-2.5 rounded-full transition ${active === s.id ? 'scale-125 ring-2 ring-white/30' : ''}`} style={{ backgroundColor: s.color }} />{s.label}
        </a>)}
      </nav>
      <a href="#contact" className="ml-auto hidden rounded-full bg-maroon px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-ink sm:block lg:ml-2">Get a quote</a>
      <button aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)} className="ml-auto grid h-11 w-11 place-items-center rounded-full bg-ink text-primer lg:hidden">{open ? <X size={20} /> : <Menu size={20} />}</button>
    </div>
    <AnimatePresence>{open && <motion.nav initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-ink/10 bg-primer lg:hidden">
      <div className="hide-scrollbar flex gap-2 overflow-x-auto px-4 py-4">{sections.map(s => <a key={s.id} href={`#${s.id}`} className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold ${active === s.id ? 'bg-ink text-white' : 'bg-cream text-ink'}`}><span className="h-3 w-3 rounded-full" style={{ background: s.color }} />{s.label}</a>)}</div>
    </motion.nav>}</AnimatePresence>
  </motion.header>
}

const services = [
  [Home, 'Residential painting', 'Fresh, durable finishes that make every room feel considered.'],
  [Building2, 'Commercial painting', 'Low-disruption programs for offices, shops and active sites.'],
  [PaintRoller, 'Interior & exterior', 'Complete surface systems, from detailed interiors to weatherproof façades.'],
  [Layers3, 'Roof painting', 'Careful preparation and protective coatings built for Melbourne weather.'],
  [Users, 'Strata & body corporate', 'Clear scheduling and communication across multi-residence projects.'],
  [Clock3, 'Ongoing maintenance', 'Planned touch-ups that protect presentation and asset value.']
]

const process = [
  ['01', 'Inspection & quote', 'We listen, inspect every surface and price the work clearly.'],
  ['02', 'Plan & schedule', 'A practical timeline built around your home or operations.'],
  ['03', 'Prepare & prime', 'Protection, repairs, sanding and the correct primer system.'],
  ['04', 'Apply & refine', 'Even, durable coats with a sharp eye for every edge.'],
  ['05', 'Final handover', 'Joint inspection, clean-up and a finish we stand behind.']
]

const trust = [
  [ShieldCheck, 'Fully insured', 'Professional cover and safe, accountable work on every site.'],
  [Sparkles, 'Finish obsessed', 'Preparation comes first, because lasting quality starts underneath.'],
  [MessageCircle, 'Clear communication', 'You always know what is happening, when and why.'],
  [Clock3, 'Dependable delivery', 'We respect your time, your property and the agreed schedule.'],
  [HardHat, 'Safe practices', 'Tidy work zones and careful methods from set-up to clean-up.']
]

const industries = [[Building2,'Offices'],[Store,'Retail'],[Hotel,'Hospitality'],[GraduationCap,'Schools'],[HeartHandshake,'Aged care'],[Stethoscope,'Medical'],[HardHat,'Builders'],[Factory,'Industrial']]

const projects = [
  { image: asset('project-interior.png'), title: 'Forest feature wall', type: 'Residential interior', pos: 'center' },
  { image: asset('project-exterior.png'), title: 'Crisp exterior refresh', type: 'Residential exterior', pos: 'center' },
  { image: asset('hero-painter.png'), title: 'Warm maroon interior', type: 'Interior transformation', pos: '70% center' },
  { image: asset('project-exterior.png'), title: 'Architectural details', type: 'Exterior finish', pos: '20% center' },
  { image: asset('project-interior.png'), title: 'Modern living space', type: 'Interior finish', pos: '80% center' }
]

const testimonials = [
  { text: 'The finish is excellent and the whole job felt easy. The team arrived when they said they would, protected everything and left our home spotless.', name: 'Melissa R.', job: 'Interior repaint · Glen Waverley' },
  { text: 'Clear quote, sensible schedule and no surprises. Our shop was refreshed around trading hours with minimal disruption.', name: 'Daniel K.', job: 'Retail project · Oakleigh' },
  { text: 'The preparation was incredibly thorough. Two years on, the exterior still looks newly painted — even through Melbourne weather.', name: 'Priya S.', job: 'Exterior repaint · Mulgrave' }
]

const suburbs = ['Chadstone','Mount Waverley','Glen Waverley','Oakleigh','Mulgrave','Clayton','Dandenong','Springvale','Keysborough','Berwick','Narre Warren','Endeavour Hills']

function App() {
  const root = useRef(null)
  const [active, setActive] = useState('home')
  const [review, setReview] = useState(0)
  const [sent, setSent] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) }), { rootMargin: '-25% 0px -60% 0px' })
    sections.forEach(s => { const el = document.getElementById(s.id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach(el => gsap.fromTo(el, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }))
      gsap.utils.toArray('.paint-drift').forEach(el => gsap.to(el, { yPercent: 18, ease: 'none', scrollTrigger: { trigger: el, scrub: 1, start: 'top bottom', end: 'bottom top' } }))
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return <div ref={root} className="bg-primer">
    <Navbar active={active} />
    <main>
      <section id="home" className="noise relative min-h-[780px] overflow-hidden bg-ink pt-[72px] text-primer lg:min-h-screen">
        <img src={asset('hero-painter.png')} alt="Professional painter applying a deep maroon finish" className="paint-drift absolute inset-0 h-[112%] w-full object-cover object-[65%_center] opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-maroon/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
        <div className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-[1440px] items-center px-5 py-24 sm:px-8 lg:px-14">
          <motion.div initial={{ opacity: 1, y: reduced ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15, duration: .7 }} className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] backdrop-blur-md"><MapPin size={15} className="text-gold" /> Melbourne & surrounds</div>
            <h1 className="display text-[clamp(4.5rem,11vw,10rem)] leading-[.82] tracking-tight">Better prep.<br/><span className="text-gold">Superior</span> finish.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-cream/80 sm:text-xl">Residential and commercial painting delivered with care, clarity and craftsmanship — from the first inspection to the final clean-up.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Splashable as="a" href="#contact" className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-ink" splash="#FBF8F3">Request a free quote <ArrowDownRight className="transition group-hover:rotate-45" size={20} /></Splashable>
              <a href="#work" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-white backdrop-blur transition hover:bg-white hover:text-ink">See our work <ArrowRight size={18} /></a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-cream/75">{['Fully insured','Clear quotes','Meticulous prep'].map(x => <span key={x} className="flex items-center gap-2"><Check size={16} className="text-gold" />{x}</span>)}</div>
          </motion.div>
        </div>
        <BrushEdge fill="#FBF8F3" />
      </section>

      <section id="services" className="relative px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><SectionHeading eyebrow="What we paint" title="Every surface. One standard." body="From a single room to an active commercial site, we tailor the coating system and schedule to the way your space is used."/><div className="reveal hidden h-20 w-40 rounded-[55%_45%_60%_40%] paint-gold lg:block" /></div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(([Icon,title,desc], i) => <Splashable as="article" key={title} className={`reveal group min-h-64 rounded-[2rem] border border-ink/10 p-7 text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl ${i === 1 || i === 4 ? 'bg-cream' : 'bg-white'}`} splash={i % 2 ? '#C6612F' : '#D6A21E'}>
              <div className={`mb-10 grid h-14 w-14 place-items-center rounded-2xl ${i % 3 === 0 ? 'bg-maroon text-white' : i % 3 === 1 ? 'bg-gold text-ink' : 'bg-forest text-white'}`}><Icon size={25}/></div>
              <h3 className="display text-2xl text-ink">{title}</h3><p className="mt-3 text-sm leading-6 text-ink/60">{desc}</p><ArrowRight className="mt-5 text-maroon transition group-hover:translate-x-2" size={18}/>
            </Splashable>)}
          </div>
        </div>
      </section>

      <section id="process" className="paint-terra noise relative overflow-hidden px-5 py-24 text-primer sm:px-8 lg:px-14 lg:py-32">
        <div className="paint-drift absolute -right-20 top-20 h-80 w-80 rounded-[42%_58%_53%_47%] bg-gold/20" />
        <div className="relative mx-auto max-w-[1320px]"><SectionHeading light eyebrow="How we work" title="Five clean steps. Zero guesswork." body="A disciplined process keeps the project moving and the finish consistent." />
          <div className="relative mt-16 grid gap-5 md:grid-cols-5"><div className="brush-line absolute left-[8%] right-[8%] top-10 hidden h-2 md:block" />
            {process.map(([n,title,desc]) => <div key={n} className="reveal relative rounded-[1.5rem] border border-white/15 bg-ink/15 p-5 backdrop-blur-sm">
              <div className="display relative z-10 mb-7 grid h-12 w-12 place-items-center rounded-full bg-primer text-xl text-maroon shadow-lg">{n}</div><h3 className="display text-xl">{title}</h3><p className="mt-3 text-sm leading-6 text-cream/70">{desc}</p>
            </div>)}
          </div>
        </div><BrushEdge fill="#1F4A33" flip />
      </section>

      <section id="why-us" className="paint-green noise relative px-5 py-24 text-primer sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1320px]"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"><SectionHeading light eyebrow="Why Superior Plus" title="Good work is easy to live with." body="It is not only about the final coat. It is how we communicate, protect your space and show up throughout the job." />
          <div className="grid gap-4 sm:grid-cols-2">{trust.map(([Icon,title,desc],i) => <div key={title} className={`reveal rounded-[1.75rem] border border-white/15 p-6 ${i === 4 ? 'sm:col-span-2 sm:grid sm:grid-cols-[auto_1fr] sm:gap-5' : ''} ${i % 2 ? 'bg-white/10' : 'bg-ink/15'}`}><Icon className="mb-5 text-gold" size={28}/><div><h3 className="display text-xl">{title}</h3><p className="mt-2 text-sm leading-6 text-cream/65">{desc}</p></div></div>)}</div>
        </div></div><BrushEdge fill="#FBF8F3" />
      </section>

      <section id="industries" className="relative px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1200px] text-center"><SectionHeading align="center" eyebrow="Commercial capability" title="Spaces that cannot stand still." body="Flexible work programs for organisations that need a great finish without putting life or business on pause." />
          <div className="mt-14 flex flex-wrap justify-center gap-3">{industries.map(([Icon,label],i) => <Splashable as="div" key={label} className={`reveal flex items-center gap-3 rounded-full border border-ink/10 px-5 py-3.5 font-bold shadow-sm ${i % 3 === 0 ? 'bg-teal text-white' : i % 3 === 1 ? 'bg-cream text-ink' : 'bg-gold text-ink'}`} splash="#7A2020"><Icon size={20}/>{label}</Splashable>)}</div>
        </div>
      </section>

      <section id="work" className="paint-maroon noise relative overflow-hidden px-5 py-24 text-primer sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1320px]"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><SectionHeading light eyebrow="Selected work" title="Colour, done properly." body="A closer look at considered colour, sharp detail and well-prepared surfaces."/><span className="text-xs font-bold uppercase tracking-[.2em] text-cream/60">Real finish · natural colour</span></div>
          <div className="mt-14 grid auto-rows-[260px] gap-4 md:grid-cols-2 lg:grid-cols-12">
            {projects.map((p,i) => <Splashable as="figure" key={p.title} className={`reveal group rounded-[1.75rem] bg-ink ${i === 0 ? 'lg:col-span-7 lg:row-span-2' : i === 1 ? 'lg:col-span-5' : i === 2 ? 'lg:col-span-5' : 'lg:col-span-6'}`} splash={i%2 ? '#D6A21E' : '#FBF8F3'}>
              <img loading="lazy" src={p.image} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" style={{objectPosition:p.pos}}/><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-6 pt-20"><p className="text-xs font-bold uppercase tracking-[.2em] text-gold">{p.type}</p><figcaption className="display mt-1 text-2xl">{p.title}</figcaption></div>
            </Splashable>)}
          </div>
        </div><BrushEdge fill="#FBF8F3" flip />
      </section>

      <section id="reviews" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="paint-drift absolute -left-20 top-20 h-72 w-72 rounded-full bg-gold/15 blur-2xl" />
        <div className="relative mx-auto max-w-[1100px]"><SectionHeading eyebrow="Client words" title="The best colour is confidence." />
          <div className="reveal mt-12 grid overflow-hidden rounded-[2.5rem] bg-cream shadow-xl md:grid-cols-[180px_1fr]">
            <div className="paint-gold flex items-center justify-center p-8"><Quote size={70} className="text-maroon" strokeWidth={1.4}/></div>
            <div className="min-h-[320px] p-8 sm:p-12"><AnimatePresence mode="wait"><motion.div key={review} initial={{opacity:0,x:24}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-24}} transition={{duration:.3}}>
              <blockquote className="text-xl font-semibold leading-9 text-ink sm:text-2xl">“{testimonials[review].text}”</blockquote><p className="mt-7 font-extrabold text-maroon">{testimonials[review].name}</p><p className="mt-1 text-sm text-ink/50">{testimonials[review].job}</p>
            </motion.div></AnimatePresence>
              <div className="mt-8 flex items-center gap-3"><button onClick={()=>setReview((review-1+testimonials.length)%testimonials.length)} aria-label="Previous testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-white"><ChevronLeft/></button><button onClick={()=>setReview((review+1)%testimonials.length)} aria-label="Next testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-white"><ChevronRight/></button><span className="ml-2 text-xs font-bold tracking-widest text-ink/45">0{review+1} / 0{testimonials.length}</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="areas" className="paint-green noise relative overflow-hidden px-5 py-24 text-primer sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[.7fr_1.3fr] lg:items-center"><SectionHeading light eyebrow="Where we work" title="Melbourne, we have you covered." body="Based in Melbourne and working across the south-east. If your suburb is nearby but not listed, send us a note — chances are we can help." />
          <div className="relative min-h-[420px]">{suburbs.map((s,i) => <motion.a href="#contact" key={s} whileHover={reduced ? {} : {scale:1.08,rotate:i%2?2:-2}} className={`absolute inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-bold shadow-lg ${i%4===0?'bg-gold text-ink':i%4===1?'bg-maroon text-white':i%4===2?'bg-primer text-ink':'bg-teal text-white'}`} style={{left:`${[4,38,66,19,55,3,73,31,58,10,45,68][i]}%`,top:`${[3,0,13,22,29,41,44,58,65,76,82,88][i]}%`}}><MapPin size={14}/>{s}</motion.a>)}</div>
        </div><BrushEdge fill="#7A2020" />
      </section>

      <section id="contact" className="paint-maroon noise relative px-5 py-24 text-primer sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-20"><div><SectionHeading light eyebrow="Free quote" title="Tell us what needs a fresh coat." body="Share a few details and we will get in touch to arrange an inspection. Clear advice, a clear scope and no pressure." />
          <div className="mt-10 space-y-4 text-sm font-semibold text-cream/75"><p className="flex items-center gap-3"><MapPin className="text-gold" size={20}/>Melbourne & south-eastern suburbs</p><p className="flex items-center gap-3"><Clock3 className="text-gold" size={20}/>Replies within one business day</p><p className="flex items-center gap-3"><ClipboardCheck className="text-gold" size={20}/>No-obligation inspection & quote</p></div>
        </div>
          <div className="reveal rounded-[2.25rem] border border-white/15 bg-ink/25 p-6 shadow-2xl backdrop-blur-sm sm:p-9">
            {sent ? <motion.div initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} className="flex min-h-[420px] flex-col items-center justify-center text-center"><div className="mb-6 grid h-20 w-20 place-items-center rounded-full bg-gold text-ink"><BadgeCheck size={42}/></div><h3 className="display text-4xl">Thanks — we’ve got it.</h3><p className="mt-4 max-w-md text-cream/70">Your project details are ready for review. We will be in touch within one business day.</p><button onClick={()=>setSent(false)} className="mt-7 text-sm font-bold text-gold underline underline-offset-4">Send another enquiry</button></motion.div> :
            <form onSubmit={e=>{e.preventDefault();setSent(true)}}>
              <div className="grid gap-5 sm:grid-cols-2"><label className="text-sm font-bold">Your name<input required name="name" autoComplete="name" className="field mt-2" placeholder="Jane Smith" /></label><label className="text-sm font-bold">Phone or email<input required name="contact" className="field mt-2" placeholder="How should we reach you?" /></label></div>
              <label className="mt-5 block text-sm font-bold">Service needed<select required name="service" defaultValue="" className="field mt-2"><option value="" disabled>Select a service</option>{services.map(([,title])=><option key={title}>{title}</option>)}</select></label>
              <label className="mt-5 block text-sm font-bold">Tell us about the project<textarea required name="message" rows="5" className="field mt-2 resize-none" placeholder="Property type, areas to paint, timing…" /></label>
              <Splashable type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-ink sm:w-auto" splash="#FBF8F3">Request my quote <ArrowRight size={19}/></Splashable>
            </form>}
          </div>
        </div>
      </section>
    </main>

    <footer className="bg-ink px-5 py-12 text-primer sm:px-8 lg:px-14"><div className="mx-auto max-w-[1320px]"><div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.2fr_1fr_1fr]">
      <div><img src={asset('superior-plus-logo.jpeg')} alt="Superior Plus Painting & Remodeling" className="h-20 w-72 rounded-xl bg-white object-contain p-2"/><p className="mt-5 max-w-sm text-sm leading-6 text-cream/55">Careful preparation, considered colour and superior finishes for Melbourne homes and businesses.</p></div>
      <div><p className="text-xs font-extrabold uppercase tracking-[.2em] text-gold">Explore</p><div className="mt-5 grid grid-cols-2 gap-3 text-sm text-cream/70">{sections.slice(1,9).map(s=><a key={s.id} href={`#${s.id}`} className="transition hover:text-white">{s.label}</a>)}</div></div>
      <div><p className="text-xs font-extrabold uppercase tracking-[.2em] text-gold">Start a project</p><a href="#contact" className="mt-5 inline-flex items-center gap-2 text-lg font-bold transition hover:text-gold">Request a free quote <ArrowRight size={18}/></a><p className="mt-3 text-sm text-cream/50">Melbourne, Victoria</p></div>
    </div><div className="flex flex-col gap-3 pt-7 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Superior Plus Painting & Remodeling.</p><p>Residential · Commercial · Strata · Maintenance</p></div></div></footer>
  </div>
}

export default App
