import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { SiInstagram, SiTiktok, SiYoutube, SiTelegram, SiX, SiFacebook, SiSpotify, SiSoundcloud } from 'react-icons/si'
import { FaRobot, FaBullseye, FaLink, FaCreditCard, FaRocket } from 'react-icons/fa'

/* ─── Animation Variants ────────────────────────────── */
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
}

const scaleUp = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
}

/* ─── Telegram SVG Icon ─────────────────────────────── */
function TgIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z" />
    </svg>
  )
}

/* ─── Navbar ────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'Xizmatlar', href: '#services' },
    { label: 'Narxlar', href: '#pricing' },
    { label: 'Jarayon', href: '#how' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="max-w-7xl mx-auto px-5 md:px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-[0_0_15px_rgba(99,102,241,0.5)]"
            style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>R</div>
          <span className="font-black text-lg md:text-xl tracking-tight text-white">
            Root<span className="text-gradient">Zero</span> SMM
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-slate-300 hover:text-white transition-colors font-medium">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="https://t.me/rootzero_smm_bot" target="_blank" rel="noopener noreferrer"
          id="nav-tg-btn" className="tg-btn !hidden lg:!inline-flex py-2 px-5 text-sm">
          <TgIcon size={17} />
          Botga kirish
        </a>

        <button id="mobile-menu-btn" onClick={() => setOpen(!open)}
          className="lg:hidden flex flex-col gap-1.5 p-2 cursor-pointer z-50">
          <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        className="lg:hidden overflow-hidden absolute top-full left-0 right-0 px-4 z-40 bg-transparent"
      >
        <div className="mt-2 rounded-2xl glass p-5 flex flex-col gap-4 shadow-xl border border-indigo-500/10">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-white font-medium text-[15px]">{l.label}</a>
          ))}
          <a href="https://t.me/rootzero_smm_bot" target="_blank" rel="noopener noreferrer"
            className="tg-btn justify-center mt-2">
            <TgIcon size={17} />
            Botga kirish
          </a>
        </div>
      </motion.div>
    </nav>
  )
}

/* ─── Hero ──────────────────────────────────────────── */
function Hero() {
  const stats = [
    { v: '50K+', l: 'Bajarilgan buyurtma' },
    { v: '5K+', l: 'Faol foydalanuvchi' },
    { v: '99%', l: 'Muvaffaqiyat darajasi' },
    { v: '24/7', l: 'Texnik yordam' },
  ]
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 px-4 md:px-6">
      {/* Background Glow Orbs */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="orb w-[300px] h-[300px] md:w-[500px] md:h-[500px] top-[-50px] left-[-50px] md:top-[-100px] md:left-[-100px]"
        style={{ background: 'radial-gradient(circle,rgba(99,102,241,.15) 0%,transparent 70%)' }} />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="orb w-[250px] h-[250px] md:w-[400px] md:h-[400px] bottom-0 right-[-50px] md:right-[-80px]"
        style={{ background: 'radial-gradient(circle,rgba(168,85,247,.12) 0%,transparent 70%)' }} />

      <div className="relative z-10 max-w-5xl mx-auto text-center w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
          className="badge mb-6 mx-auto w-fit text-xs md:text-sm">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block" />
          O'zbekistondagi #1 SMM Panel
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="font-black leading-tight mb-5 md:mb-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
          style={{ fontFamily: 'Syne, sans-serif' }}>
          Ijtimoiy tarmoqlarda{' '}
          <span className="text-gradient block sm:inline">tez o'sish</span>{' '}
          endi oson
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 md:mb-10 leading-relaxed px-2">
          RootZero SMM boti orqali Instagram, YouTube, TikTok, Telegram va boshqa
          ijtimoiy tarmoqlar uchun{' '}
          <span className="text-white font-medium">eng arzon va tez xizmatlarni</span>{' '}
          bir zumda buyurtma qiling.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="https://t.me/rootzero_smm_bot" target="_blank" rel="noopener noreferrer"
            id="hero-tg-btn" className="tg-btn w-full sm:w-auto justify-center">
            <TgIcon size={20} />
            Botni ishga tushirish
          </a>
          <a href="#services" id="hero-services-btn" className="btn-outline w-full sm:w-auto text-center">
            Xizmatlarni ko'rish →
          </a>
        </motion.div>

        <motion.div
          variants={staggerContainer} initial="hidden" animate="visible"
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto px-2">
          {stats.map((s, i) => (
            <motion.div key={i} variants={fadeInUp} className="stat-card py-5 md:py-6 px-4">
              <div className="text-2xl md:text-3xl lg:text-4xl font-black text-gradient">{s.v}</div>
              <div className="text-[11px] md:text-xs text-slate-400 mt-1 md:mt-2 font-medium">{s.l}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ─── Ticker ────────────────────────────────────────── */
function Ticker() {
  const platforms = [
    { name: 'Instagram', icon: <SiInstagram size={22} className="text-[#E1306C]" /> },
    { name: 'TikTok', icon: <SiTiktok size={22} className="text-[#00f2ea]" /> },
    { name: 'YouTube', icon: <SiYoutube size={22} className="text-[#FF0000]" /> },
    { name: 'Telegram', icon: <SiTelegram size={22} className="text-[#2AABEE]" /> },
    { name: 'Twitter/X', icon: <SiX size={20} className="text-white" /> },
    { name: 'Facebook', icon: <SiFacebook size={22} className="text-[#1877F2]" /> },
    { name: 'Spotify', icon: <SiSpotify size={22} className="text-[#1DB954]" /> },
    { name: 'SoundCloud', icon: <SiSoundcloud size={22} className="text-[#ff7700]" /> },
  ]
  const doubled = [...platforms, ...platforms, ...platforms]

  return (
    <section className="py-6 md:py-8 overflow-hidden border-y" style={{ borderColor: 'rgba(99,102,241,.1)' }}>
      <div className="ticker-track">
        {doubled.map((p, i) => (
          <div key={i} className="flex items-center gap-2.5 mx-5 md:mx-8 shrink-0 opacity-70 hover:opacity-100 transition-opacity">
            <span className="">{p.icon}</span>
            <span className="font-semibold text-[13px] md:text-sm text-white whitespace-nowrap">{p.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── Services ──────────────────────────────────────── */
const SERVICES = [
  {
    platform: 'Instagram', icon: <SiInstagram size={26} />,
    gradient: 'linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)',
    items: ['Followerlar', 'Liklar', 'Ko\u02BBrishlar', 'Izohlar', 'Story ko\u02BBrishlar'],
  },
  {
    platform: 'TikTok', icon: <SiTiktok size={26} />,
    gradient: 'linear-gradient(135deg,#00f2ea,#ff0050)',
    items: ['Followerlar', 'Liklar', 'Ko\u02BBrishlar', 'Share', 'Izohlar'],
  },
  {
    platform: 'YouTube', icon: <SiYoutube size={26} />,
    gradient: 'linear-gradient(135deg,#ff0000,#cc0000)',
    items: ['Obunacholar', 'Ko\u02BBrishlar', 'Liklar', 'Izohlar', 'Soat ko\u02BBrewish'],
  },
  {
    platform: 'Telegram', icon: <SiTelegram size={26} />,
    gradient: 'linear-gradient(135deg,#0088cc,#229ED9)',
    items: ['Kanal a\u02BFzolari', 'Post ko\u02BBrishlar', 'Reactions', 'Votes', 'Share'],
  },
  {
    platform: 'Twitter / X', icon: <SiX size={22} />,
    gradient: 'linear-gradient(135deg,#1DA1F2,#000000)',
    items: ['Followerlar', 'Liklar', 'Retweet', 'Ko\u02BBrishlar', 'Izohlar'],
  },
  {
    platform: 'Facebook', icon: <SiFacebook size={26} />,
    gradient: 'linear-gradient(135deg,#1877F2,#0a58ca)',
    items: ['Sahifa liklar', 'Followerlar', 'Post liklar', 'Ko\u02BBrishlar', 'Izohlar'],
  },
]

function Services() {
  return (
    <section id="services" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}
          className="text-center mb-12 md:mb-16">
          <div className="badge mb-4 mx-auto w-fit">Xizmatlar</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4" style={{ fontFamily: 'Syne,sans-serif' }}>
            Barcha tarmoqlar <span className="text-gradient">bir joyda</span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto">
            6+ ijtimoiy tarmoq uchun 50+ xizmat turini tez va ishonchli tarzda bajaring
          </p>
        </motion.div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {SERVICES.map((s, i) => (
            <motion.div key={i} variants={scaleUp} className="service-card group">
              <div className="flex items-center sm:items-start gap-4 mb-5">
                <div className="platform-icon text-white shadow-lg" style={{ background: s.gradient }}>{s.icon}</div>
                <div>
                  <h3 className="font-bold text-lg text-white group-hover:text-indigo-300 transition-colors">{s.platform}</h3>
                  <p className="text-xs text-indigo-400/80">{s.items.length} xizmat turi</p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {s.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-3 text-[13px] md:text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-indigo-500/10">
                <a href="https://t.me/rootzero_smm_bot" target="_blank" rel="noopener noreferrer"
                  className="text-indigo-400 text-sm font-medium hover:text-indigo-300 transition-colors flex items-center gap-2">
                  Buyurtma berish
                  <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ─── How It Works ──────────────────────────────────── */
const STEPS = [
  { num: '01', icon: <FaRobot size={20} />, title: 'Botni ishga tushiring', desc: "Telegram'da @rootzero_smm_bot botiga /start yuboring va ro'yxatdan o'ting." },
  { num: '02', icon: <FaBullseye size={20} />, title: 'Xizmatni tanlang', desc: "Kerakli ijtimoiy tarmoq va xizmat turini menyudan tanlang." },
  { num: '03', icon: <FaLink size={20} />, title: 'Profil linkini kiriting', desc: "Sahifangiz yoki postingiz havolasini botga yuboring." },
  { num: '04', icon: <FaCreditCard size={20} />, title: "To'lov qiling", desc: "Payme, Click yoki kripto orqali qulay to'lov usulini tanlang." },
  { num: '05', icon: <FaRocket size={20} />, title: 'Natijani kuting', desc: 'Buyurtmangiz avtomatik bajariladi. Odatda 0–6 soat ichida yetkaziladi.' },
]

function HowItWorks() {
  return (
    <section id="how" className="py-16 md:py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg,transparent 0%,rgba(99,102,241,.03) 50%,transparent 100%)' }}>
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}
          className="text-center mb-12 md:mb-16">
          <div className="badge mb-4 mx-auto w-fit">Jarayon</div>
          <h2 className="text-3xl md:text-5xl font-black mb-4" style={{ fontFamily: 'Syne,sans-serif' }}>
            <span className="text-gradient">5 qadam</span> bilan boshlang
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            {"Ro'yxatdan o'tishdan tortib natijagacha — hammasi bot orqali"}
          </p>
        </motion.div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
          className="space-y-4">
          {STEPS.map((step, i) => (
            <motion.div key={i} variants={fadeInUp}
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 p-5 md:p-6 rounded-2xl transition-all hover:bg-white/[0.03] group border border-transparent hover:border-indigo-500/10">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center text-indigo-400 glass group-hover:scale-110 group-hover:text-indigo-300 transition-all shadow-[0_0_15px_rgba(99,102,241,0.15)]">
                  {step.icon}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="text-[10px] md:text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 tracking-widest uppercase bg-indigo-500/10 px-2 py-0.5 rounded-full">{step.num} QADAM</span>
                  <h3 className="font-bold text-white text-[15px] md:text-base">{step.title}</h3>
                </div>
                <p className="text-slate-400 text-[13px] md:text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="mt-12 md:mt-16 text-center">
          <a href="https://t.me/rootzero_smm_bot" target="_blank" rel="noopener noreferrer"
            className="tg-btn inline-flex w-full sm:w-auto justify-center">
            <TgIcon size={20} />
            Hoziroq boshlash
          </a>
        </motion.div>
      </div>
    </section>
  )
}

/* ─── Pricing ───────────────────────────────────────── */
const PLANS = [
  {
    name: 'Starter', desc: 'Yangi boshlaganlar', price: '5 000', currency: "so'm",
    features: ['Instagram follower (1000)', 'TikTok view (5000)', 'Tez yetkazish', 'Kafolat 30 kun'],
    cta: 'Boshlash', featured: false,
  },
  {
    name: 'Growth', desc: 'Kanallar va bizneslar', price: '25 000', currency: "so'm", badge: '🔥 Mashhur',
    features: ['Barcha tarmoqlar', 'Tezkor yetkazish', 'Kafolat 60 kun', 'Ustuvor navbat', 'Bepul maslahat'],
    cta: 'Buyurtma berish', featured: true,
  },
  {
    name: 'Agency', desc: 'Ommaviy buyurtmalar', price: '99 000', currency: "so'm",
    features: ['Cheksiz xizmatlar', 'API integratsiya', 'Shaxsiy menejer', 'Ommaviy chegirmalar', '24/7 yordam'],
    cta: "Bog'lanish", featured: false,
  },
]

function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}
          className="text-center mb-12 md:mb-16">
          <div className="badge mb-4 mx-auto w-fit">Narxlar</div>
          <h2 className="text-3xl md:text-5xl font-black mb-4" style={{ fontFamily: 'Syne,sans-serif' }}>
            <span className="text-gradient">Shaffof</span> narxlar
          </h2>
          <p className="text-slate-400 text-base md:text-lg">{"Yashirin to'lovlar yo'q — faqat sifat va tezlik"}</p>
        </motion.div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center pt-5">
          {PLANS.map((plan, i) => (
            <motion.div key={i} variants={scaleUp}
              className={`pricing-card ${plan.featured ? 'featured md:scale-[1.05] border-indigo-500/50 shadow-[0_0_40px_rgba(99,102,241,0.15)] relative z-10' : 'opacity-90 hover:opacity-100'}`}>
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 shadow-lg">
                  <span className="text-white text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap tracking-wide"
                    style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
                    {plan.badge}
                  </span>
                </div>
              )}
              <div className="mb-5 md:mb-6">
                <h3 className="font-black text-xl md:text-2xl text-white mb-1.5">{plan.name}</h3>
                <p className="text-slate-400 text-[13px] md:text-sm">{plan.desc}</p>
              </div>
              <div className="mb-6 md:mb-8 pb-6 border-b border-indigo-500/10">
                <span className="text-3xl md:text-4xl font-black text-white">{plan.price}</span>
                <span className="text-slate-400 text-[13px] md:text-sm ml-2">{plan.currency}</span>
              </div>
              <ul className="space-y-3.5 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3 text-[13px] md:text-sm text-slate-300">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] flex-shrink-0 text-white mt-0.5"
                      style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>✓</span>
                    <span className="leading-tight">{f}</span>
                  </li>
                ))}
              </ul>
              <a href="https://t.me/rootzero_smm_bot" target="_blank" rel="noopener noreferrer"
                className={`block w-full text-center py-3.5 md:py-3 px-6 rounded-xl font-semibold text-sm transition-all ${plan.featured ? 'btn-primary' : 'btn-outline'}`}>
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
          className="text-center text-slate-500 text-[11px] md:text-xs mt-10 md:mt-12 px-4">
          * Bot ichida to&apos;liq narx ro&apos;yxati mavjud. Ommaviy buyurtmalar uchun alohida chegirmalar va API bor.
        </motion.p>
      </div>
    </section>
  )
}

/* ─── Testimonials ──────────────────────────────────── */
const REVIEWS = [
  {
    name: 'Jasur T.', handle: '@jasur_official', avatar: 'J', platform: 'Instagram', stars: 5,
    text: 'Instagram followerlarim 2 kunda 5000 ga oshdi. Sifat ajoyib, hech kim fake emas. Tavsiya qilaman!'
  },
  {
    name: 'Nilufar X.', handle: '@nilufarxon', avatar: 'N', platform: 'TikTok', stars: 5,
    text: 'TikTok view xizmati juda tez. 10k view 2 soatda ko\'paydi. Narx ham boshqalardan umuman arzon.'
  },
  {
    name: 'Bobur K.', handle: '@boburuz', avatar: 'B', platform: 'Telegram', stars: 5,
    text: "Telegram kanalimga 3000 a'zo qo'shdim. Hamma a'zolar real ko'rinadi. Davomiy foydalanaman."
  },
  {
    name: 'Dilnoza A.', handle: '@dilnoza_smm', avatar: 'D', platform: 'YouTube', stars: 5,
    text: "Agency rejimini ishlataman. API bor, saytdan ulab sotishga juda qulay. Ustuvor yordam uchun rahmat!"
  },
]

function Testimonials() {
  return (
    <section id="reviews" className="py-16 md:py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg,transparent 0%,rgba(168,85,247,.03) 50%,transparent 100%)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}
          className="text-center mb-12 md:mb-16">
          <div className="badge mb-4 mx-auto w-fit">Mijozlar fikri</div>
          <h2 className="text-3xl md:text-5xl font-black mb-4" style={{ fontFamily: 'Syne,sans-serif' }}>
            Ular bizni <span className="text-gradient">tanladi</span>
          </h2>
        </motion.div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {REVIEWS.map((r, i) => (
            <motion.div key={i} variants={fadeInUp} className="service-card transition-all hover:scale-[1.01]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center font-bold text-white text-sm shadow-md"
                    style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>{r.avatar}</div>
                  <div>
                    <div className="font-bold text-white text-[13px] md:text-sm">{r.name}</div>
                    <div className="text-indigo-400 text-[11px] md:text-xs font-medium">{r.handle}</div>
                  </div>
                </div>
                <div className="text-[10px] md:text-xs text-slate-300 font-medium glass px-3 py-1 rounded-full border border-indigo-500/20">{r.platform}</div>
              </div>
              <p className="text-slate-300 text-[13px] md:text-sm leading-relaxed mb-4 italic">&ldquo;{r.text}&rdquo;</p>
              <div className="flex gap-1 border-t border-indigo-500/10 pt-3">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <span key={j} className="text-[#FFD700] text-sm hidden group-hover:block transition-all transform hover:scale-125">★</span>
                ))}
                {Array.from({ length: r.stars }).map((_, j) => (
                  <span key={j} className="text-[#FFD700] text-sm">★</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ─── FAQ ───────────────────────────────────────────── */
const FAQS = [
  { q: 'Xizmatlar qanchalik tez bajariladi?', a: "Ko'pchilik xizmatlar 0–6 soat ichida bajariladi. Ba'zi katta hajmli buyurtmalar 24 soatga qadar ketishi mumkin." },
  { q: "To'lov qanday amalga oshiriladi?", a: "Payme, Click, Uzcard va kripto orqali to'lov qilishingiz mumkin. To'lov botda avtomatik tarzda amalga oshiriladi." },
  { q: 'Followerlar haqiqiymi yoki botmi?', a: "Biz maksimal HQ (yuqori sifat) profillarnig aralash paketlarini taklif qilamiz. Profil linki yashirin bo'lmagan bo'lishi shart." },
  { q: 'Kafolat bormi?', a: "Ha, barcha xizmatlarimizda 30–60 kunlik kafolat mavjud. Agar follower kamayib ketsa, bepul to'ldirib beramiz." },
  { q: "API bor va integratsiya qilsa bo'ladimi?", a: "Ha, Agency foydalanuvchilari uchun to'liq API mavjud. Bot orqali API kalitni olib, o'z dasturingizga ulashingiz mumkin." },
]

function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)

  return (
    <section id="faq" className="py-16 md:py-24 relative z-10">
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}
          className="text-center mb-10 md:mb-16">
          <div className="badge mb-4 mx-auto w-fit">Ko&apos;p so&apos;raladigan savollar</div>
          <h2 className="text-3xl md:text-5xl font-black" style={{ fontFamily: 'Syne,sans-serif' }}>
            <span className="text-gradient">FAQ</span>
          </h2>
        </motion.div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          className="space-y-3">
          {FAQS.map((faq, i) => (
            <motion.div key={i} variants={fadeInUp} className="faq-item bg-[#111827] bg-opacity-40 backdrop-blur-md">
              <button onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-4 md:p-5 text-left hover:bg-white/[0.02] transition-colors focus:outline-none">
                <span className="font-semibold text-slate-200 text-[13px] md:text-base leading-snug">{faq.q}</span>
                <span className={`text-indigo-400 font-bold transition-transform duration-300 flex-shrink-0 ${openIdx === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              <div aria-hidden={openIdx !== i} className={`overflow-hidden transition-all duration-300 ease-in-out ${openIdx === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="px-4 md:px-5 pb-4 md:pb-5 text-slate-400 text-[13px] md:text-sm leading-relaxed border-t border-indigo-500/10 pt-3 mt-1 md:mt-0">{faq.a}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ─── CTA Banner ────────────────────────────────────── */
function CTABanner() {
  return (
    <section id="cta" className="py-16 md:py-20 px-4 md:px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto relative overflow-hidden rounded-2xl md:rounded-3xl p-8 md:p-14 text-center shadow-[0_20px_50px_rgba(99,102,241,0.2)]"
        style={{
          background: 'linear-gradient(135deg,rgba(99,102,241,.2) 0%,rgba(168,85,247,.15) 50%,rgba(34,211,238,.1) 100%)',
          border: '1px solid rgba(99,102,241,.3)',
          backdropFilter: 'blur(20px)'
        }}>
        <div className="orb" style={{ width: 150, height: 150, top: -20, left: -20, background: 'radial-gradient(circle,rgba(99,102,241,.4) 0%,transparent 70%)' }} />
        <div className="orb" style={{ width: 200, height: 200, bottom: -50, right: -50, background: 'radial-gradient(circle,rgba(168,85,247,.3) 0%,transparent 70%)' }} />

        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-4xl md:text-5xl mb-5 text-indigo-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            <FaRocket />
          </motion.div>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-black mb-4 text-white leading-tight" style={{ fontFamily: 'Syne,sans-serif' }}>
            Bugun o&apos;sishni boshlang!
          </h2>
          <p className="text-slate-300 text-sm md:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Minglab foydalanuvchilar allaqachon RootZero SMM orqali o&apos;z auditoriyalarini oshirmoqda.
            Navbat sizniki!
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            href="https://t.me/rootzero_smm_bot" target="_blank" rel="noopener noreferrer"
            id="cta-main-btn" className="tg-btn inline-flex text-sm md:text-base px-6 md:px-8 py-3.5 md:py-4 w-full sm:w-auto justify-center shadow-xl">
            <TgIcon size={22} />
            Botni hozir ochish — Bepul
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}

/* ─── Footer ────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="py-10 md:py-12 border-t mt-12 bg-[#080b14]" style={{ borderColor: 'rgba(99,102,241,.1)' }}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl flex items-center justify-center font-black text-white"
              style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>R</div>
            <span className="font-black text-lg md:text-xl text-white">Root<span className="text-gradient">Zero</span> SMM</span>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-[13px] md:text-sm text-slate-400">
            {['#services:Xizmatlar', '#pricing:Narxlar', '#faq:FAQ'].map(s => {
              const [href, label] = s.split(':')
              return <a key={href} href={href} className="hover:text-white transition-colors">{label}</a>
            })}
            <a href="https://t.me/rootzero_smm_bot" target="_blank" rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 transition-colors font-medium">Botga o'tish</a>
          </div>

          <p className="text-slate-600 text-[11px] md:text-[13px] text-center md:text-left">
            &copy; {new Date().getFullYear()} RootZero SMM. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ─── App ───────────────────────────────────────────── */
export default function App() {
  return (
    <div className="bg-grid min-h-screen relative overflow-x-hidden">
      <div className="noise" />
      <Navbar />
      <Hero />
      <Ticker />
      <Services />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Footer />
    </div>
  )
}
