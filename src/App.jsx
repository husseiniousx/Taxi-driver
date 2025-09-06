import { useMemo, useState } from 'react'
import { Car, Phone, Clock, Shield, Star, Menu, X, Navigation, MapPin, Wallet, Calendar, Send, Mail, CheckCircle, ArrowRight, Sun, Moon } from 'lucide-react'
import React from 'react';

function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)

  useMemo(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const NavLink = ({ href, children }) => (
    <a href={href} className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
      {children}
    </a>
  )

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200 dark:bg-slate-950/70 dark:border-slate-800">
      <nav className="container flex items-center justify-between py-3">
        <a href="#" className="flex items-center gap-2 font-bold text-lg"><Car className="h-6 w-6 text-brand-600"/> Hassan Taxi</a>
        <div className="hidden md:flex items-center gap-1 text-sm">
          <NavLink href="#services">Services</NavLink>
          <NavLink href="#fleet">Fleet</NavLink>
          <NavLink href="#pricing">Pricing</NavLink>
          <NavLink href="#reviews">Reviews</NavLink>
          <NavLink href="#contact">Contact</NavLink>
          <button onClick={() => setDark(!dark)} className="ml-1 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Toggle theme">
            {dark ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
          </button>
          <a href="#book" className="btn btn-primary ml-2">Book a Ride <ArrowRight className="h-4 w-4"/></a>
        </div>
        <div className="md:hidden flex items-center gap-2">
          <button onClick={() => setDark(!dark)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Toggle theme">
            {dark ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
          </button>
          <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X className="h-6 w-6"/> : <Menu className="h-6 w-6"/>}
          </button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800">
          <div className="container py-3 flex flex-col gap-2 text-sm">
            <a href="#services" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">Services</a>
            <a href="#fleet" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">Fleet</a>
            <a href="#pricing" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">Pricing</a>
            <a href="#reviews" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">Reviews</a>
            <a href="#contact" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">Contact</a>
            <a href="#book" onClick={() => setOpen(false)} className="btn btn-primary">Book a Ride</a>
          </div>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 to-transparent dark:from-slate-900" />
      <div className="container grid md:grid-cols-2 gap-10 items-center py-14 md:py-20">
        <div>
          <div className="badge mb-4 w-max"><Shield className="h-4 w-4"/> Licensed • 24/7</div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Safe, Fast, Reliable —
            <span className="text-brand-700"> Your Local Taxi</span>
          </h1>
          <p className="mt-4 section-muted text-base md:text-lg">Airport transfers, city rides, and hourly bookings. Professional driver, clean cars, upfront pricing.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#book" className="btn btn-primary">Book Now <Calendar className="h-4 w-4"/></a>
            <a href="tel:+491234567890" className="btn btn-ghost"><Phone className="h-4 w-4"/> +49 123 456 7890</a>
          </div>
          <ul className="mt-6 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-brand-600"/> Fixed airport rates</li>
            <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-brand-600"/> Card & cash accepted</li>
            <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-brand-600"/> Child seats on request</li>
          </ul>
        </div>
        <div className="relative">
          <div className="aspect-video rounded-3xl overflow-hidden shadow-soft border border-slate-200 dark:border-slate-800">
            <img src="https://images.unsplash.com/photo-1511733897353-5ff9f1b2ab3b?q=80&w=1600&auto=format&fit=crop" alt="Taxi interior" className="h-full w-full object-cover"/>
          </div>
          <div className="absolute -bottom-6 -left-6 hidden md:block">
            <div className="card">
              <p className="text-xs text-slate-500">Avg. pickup time</p>
              <p className="flex items-center gap-2 font-semibold"><Clock className="h-4 w-4 text-brand-600"/> 7–10 min</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function BookingForm() {
  const [form, setForm] = useState({ pickup: '', dropoff: '', date: '', time: '', car: 'standard', notes: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e){
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e){
    e.preventDefault()
    // In real app, POST to your backend here
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="book" className="container py-10 md:py-16">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="section-title">Book Your Ride</h2>
          <p className="section-muted mt-2">Instant online request. You'll receive a confirmation by phone or email.</p>
          <form onSubmit={handleSubmit} className="mt-6 card grid gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Pickup location</label>
                <div className="mt-1 relative">
                  <Navigation className="absolute left-3 top-2.5 h-4 w-4 text-slate-400"/>
                  <input name="pickup" required placeholder="Address or pin" className="input pl-9" value={form.pickup} onChange={handleChange}/>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Drop‑off location</label>
                <div className="mt-1 relative">
                  <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-slate-400"/>
                  <input name="dropoff" required placeholder="Address or airport" className="input pl-9" value={form.dropoff} onChange={handleChange}/>
                </div>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium">Date</label>
                <input type="date" name="date" required className="input" value={form.date} onChange={handleChange}/>
              </div>
              <div>
                <label className="text-sm font-medium">Time</label>
                <input type="time" name="time" required className="input" value={form.time} onChange={handleChange}/>
              </div>
              <div>
                <label className="text-sm font-medium">Car type</label>
                <select name="car" className="input" value={form.car} onChange={handleChange}>
                  <option value="standard">Standard</option>
                  <option value="comfort">Comfort</option>
                  <option value="van">Van (6 seats)</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Notes (child seat, luggage, etc.)</label>
              <textarea name="notes" rows={3} className="input" placeholder="Optional" value={form.notes} onChange={handleChange} />
            </div>
            <div className="flex items-center gap-3">
              <button className="btn btn-primary" type="submit"><Send className="h-4 w-4"/> Request Booking</button>
              <p className="text-xs section-muted">By submitting you agree to our terms of service.</p>
            </div>
            {submitted && (
              <div className="rounded-xl bg-green-50 border border-green-200 p-3 text-sm text-green-800">
                Request sent! We'll contact you shortly to confirm. ✅
              </div>
            )}
          </form>
        </div>
        <div className="card">
          <h3 className="font-semibold text-lg flex items-center gap-2"><Shield className="h-5 w-5 text-brand-600"/> Why ride with me?</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><Clock className="h-5 w-5 text-brand-600 mt-0.5"/> <span><strong>Always on time.</strong> Real‑time navigation and buffer planning.</span></li>
            <li className="flex gap-3"><Wallet className="h-5 w-5 text-brand-600 mt-0.5"/> <span><strong>Fair pricing.</strong> No hidden fees. Receipts for business trips.</span></li>
            <li className="flex gap-3"><Shield className="h-5 w-5 text-brand-600 mt-0.5"/> <span><strong>Safe & clean.</strong> Regularly serviced vehicles, child seats upon request.</span></li>
            <li className="flex gap-3"><Phone className="h-5 w-5 text-brand-600 mt-0.5"/> <span><strong>24/7 support.</strong> Call or WhatsApp anytime.</span></li>
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-3 text-center">
            <div className="card"><p className="text-2xl font-bold">1,200+</p><p className="text-xs section-muted">Happy clients</p></div>
            <div className="card"><p className="text-2xl font-bold">4.9 <span className="text-sm align-top">/5</span></p><p className="text-xs section-muted">Average rating</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const items = [
    { icon: <Navigation className="h-6 w-6"/>, title: 'City Rides', desc: 'Point‑to‑point trips with live traffic routing.' },
    { icon: <MapPin className="h-6 w-6"/>, title: 'Airport Transfers', desc: 'Fixed‑rate pickups and drop‑offs, flight tracking.' },
    { icon: <Clock className="h-6 w-6"/>, title: 'Hourly Hire', desc: 'Stay with you for errands, meetings, or tours.' },
  ]
  return (
    <section id="services" className="container py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="section-title">Services</h2>
        <p className="section-muted mt-2">Choose what fits your trip. Simple, transparent, and flexible.</p>
      </div>
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <div key={i} className="card">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-brand-50 text-brand-700 border border-brand-100">{it.icon}</div>
              <h3 className="font-semibold text-lg">{it.title}</h3>
            </div>
            <p className="mt-3 text-sm section-muted">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Fleet() {
  const cars = [
    { name: 'Standard Sedan', img: 'https://images.unsplash.com/photo-1549924231-f129b911e442?q=80&w=1600&auto=format&fit=crop', tags: ['2‑3 pax', '2 suitcases'] },
    { name: 'Comfort', img: 'https://images.unsplash.com/photo-1518306727298-4c17e1bf6942?q=80&w=1600&auto=format&fit=crop', tags: ['3‑4 pax', '3 suitcases'] },
    { name: 'Van', img: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=1600&auto=format&fit=crop', tags: ['Up to 6 pax', '4+ suitcases'] },
  ]
  return (
    <section id="fleet" className="container py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="section-title">Fleet</h2>
        <p className="section-muted mt-2">Clean, comfortable, and regularly maintained vehicles.</p>
      </div>
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {cars.map((c, i) => (
          <div key={i} className="card overflow-hidden p-0">
            <div className="aspect-video overflow-hidden">
              <img src={c.img} alt={c.name} className="h-full w-full object-cover hover:scale-105 transition"/>
            </div>
            <div className="p-5">
              <h3 className="font-semibold text-lg">{c.name}</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {c.tags.map((t, j) => <span key={j} className="badge">{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Pricing() {
  const rows = [
    { route: 'City (in‑zone)', price: 'from €12' },
    { route: 'Airport ↔ City Center', price: '€45 fixed' },
    { route: 'Hourly (minimum 2h)', price: '€35/h' },
  ]
  return (
    <section id="pricing" className="container py-16">
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="section-title">Transparent Pricing</h2>
          <p className="section-muted mt-2">No surprises. Tolls and parking are included unless specified.</p>
          <div className="mt-6 card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500">
                  <th className="py-2">Route / Service</th>
                  <th className="py-2">Price</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-t border-slate-100 dark:border-slate-800">
                    <td className="py-3">{r.route}</td>
                    <td className="py-3 font-semibold">{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs section-muted mt-3">* Prices may vary slightly based on traffic and exact locations.</p>
        </div>
        <div className="card">
          <h3 className="font-semibold text-lg flex items-center gap-2"><Wallet className="h-5 w-5 text-brand-600"/> Payment Options</h3>
          <ul className="mt-4 text-sm space-y-2">
            <li>• Cash (EUR)</li>
            <li>• Card (Visa / MasterCard / Apple Pay / Google Pay)</li>
            <li>• Invoice for corporate clients</li>
          </ul>
          <a href="#book" className="btn btn-primary mt-6 w-full">Book at these rates <ArrowRight className="h-4 w-4"/></a>
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  const list = [
    { name: 'Jonas M.', text: 'On time and very friendly. Car was spotless. Will book again!', stars: 5 },
    { name: 'Elena K.', text: 'Smooth airport transfer. Transparent fixed price. Recommended.', stars: 5 },
    { name: 'Mark M.', text: 'Needed a child seat — no problem. Great communication.', stars: 5 },
  ]
  return (
    <section id="reviews" className="container py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="section-title">What Clients Say</h2>
        <p className="section-muted mt-2">Real feedback from recent rides.</p>
      </div>
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {list.map((r, i) => (
          <div key={i} className="card">
            <div className="flex items-center gap-2 text-amber-500">
              {Array.from({length: r.stars}).map((_, k) => <Star key={k} className="h-4 w-4 fill-current"/>) }
            </div>
            <p className="mt-3 text-sm section-muted">“{r.text}”</p>
            <p className="mt-4 text-sm font-semibold">{r.name}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function FAQ() {
  const qas = [
    { q: 'Do you track flights?', a: 'Yes. If your flight is delayed, pickup time is adjusted automatically.' },
    { q: 'Can I get a receipt?', a: 'Absolutely. Digital receipts are provided for every trip upon request.' },
    { q: 'Do you provide child seats?', a: 'Yes, please request in the notes field when booking.' },
  ]
  return (
    <section className="container py-16">
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="section-title">FAQs</h2>
          <p className="section-muted mt-2">Answers to common questions.</p>
        </div>
        <div className="space-y-4">
          {qas.map((x, i) => (
            <details key={i} className="card">
              <summary className="cursor-pointer font-medium">{x.q}</summary>
              <p className="mt-2 text-sm section-muted">{x.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="container py-16">
      <div className="card grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-muted mt-2">Have questions or need a custom quote? I usually respond within minutes.</p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-center gap-3"><Phone className="h-5 w-5 text-brand-600"/> <a href="tel:+491234567890" className="hover:underline">+49 123 456 7890</a></li>
            <li className="flex items-center gap-3"><Mail className="h-5 w-5 text-brand-600"/> <a href="mailto:rides@hassantaxi.com" className="hover:underline">rides@hassantaxi.com</a></li>
          </ul>
          <p className="text-xs section-muted mt-4">Service area: City & surrounding region. 24/7 upon request.</p>
        </div>
        <form className="grid gap-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <input className="input" placeholder="Your name"/>
            <input className="input" placeholder="Phone or email"/>
          </div>
          <textarea className="input" rows={4} placeholder="How can I help?"/>
          <button className="btn btn-primary w-max"><Send className="h-4 w-4"/> Send Message</button>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-200 dark:border-slate-800">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <p className="text-slate-500">© {new Date().getFullYear()} Hassan Taxi — All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="#pricing" className="hover:underline">Pricing</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <a href="#book" className="btn btn-primary">Book Now</a>
        </div>
      </div>
    </footer>
  )
}

export default function App(){
  return (
    <>
      <Navbar />
      <Hero />
      <BookingForm />
      <Services />
      <Fleet />
      <Pricing />
      <Reviews />
      <FAQ />
      <Contact />
      <Footer />
    </>
  )
}
