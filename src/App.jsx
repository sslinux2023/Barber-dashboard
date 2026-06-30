import React, { useState, useEffect } from 'react';

// ─── WHATSAPP PHONE ─────────────────────────────────────
const WA_NUMBER = '212625227146';
const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

// ─── DATA ────────────────────────────────────────────────
const SERVICES = [
  { id: 1, icon: '✂️', name: 'Luxury Haircut', price: 60, duration: 30, desc: 'Precision cut tailored to your shape, premium wash & finish.' },
  { id: 2, icon: '🧔', name: 'Beard Sculpting', price: 40, duration: 20, desc: 'Hot towel, razor line, and premium beard oil ritual.' },
  { id: 3, icon: '👑', name: 'Royal Full Pack', price: 130, duration: 60, desc: 'Haircut + Beard + Facial mask. The complete executive look.' },
  { id: 4, icon: '💆', name: 'Hot Towel Facial', price: 50, duration: 25, desc: 'Deep cleanse, hot towel ritual, and moisturizing mask.' },
  { id: 5, icon: '✨', name: 'Keratin Infusion', price: 250, duration: 90, desc: 'Deep straightening & smoothing treatment for flawless texture.' },
  { id: 6, icon: '🧪', name: 'Protein Therapy', price: 200, duration: 75, desc: 'Structural repair to strengthen and revitalize thick hair.' },
];

const GALLERY = [
  { url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80', label: 'Classic Fade' },
  { url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80', label: 'Beard Lineup' },
  { url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80', label: 'Skin Fade' },
  { url: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&q=80', label: 'Low Taper' },
  { url: 'https://images.unsplash.com/photo-1541533848490-bc8115cd6522?w=600&q=80', label: 'Royal Pack' },
  { url: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80', label: 'Barber Craft' },
];

// ─── UTILS ───────────────────────────────────────────────
function todayStr() {
  return new Date().toLocaleDateString('fr-MA', { weekday: 'long', day: 'numeric', month: 'long' });
}
function timeNow() {
  return new Date().toLocaleTimeString('fr-MA', { hour: '2-digit', minute: '2-digit' });
}

// ═══════════════════════════════════════════════════════════
// 🌐  LANDING PAGE
// ═══════════════════════════════════════════════════════════
function LandingPage({ onEnterDash }) {
  const [activeTab, setActiveTab] = useState('standard');
  const [lightboxImg, setLightboxImg] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const standard = SERVICES.slice(0, 4);
  const premium = SERVICES.slice(4);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div style={L.page}>
      {/* ── STICKY NAV ── */}
      <nav style={{ ...L.nav, background: scrolled ? 'rgba(7,7,8,0.95)' : 'transparent', backdropFilter: scrolled ? 'blur(12px)' : 'none', borderBottom: scrolled ? '1px solid #1c1c22' : 'none' }}>
        <span style={L.navLogo}>💈 lineUpBarber</span>
        <div style={L.navLinks}>
          <button style={L.navBtn} onClick={() => scrollTo('services')}>Services</button>
          <button style={L.navBtn} onClick={() => scrollTo('gallery')}>Gallery</button>
          <button style={L.navBtn} onClick={() => scrollTo('contact')}>Contact</button>
          <a href={waLink('Salam! Je voudrais réserver un rendez-vous.')} target="_blank" rel="noreferrer" style={L.navWa}>📲 Book Now</a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <header style={L.hero}>
        <div style={L.heroOverlay} />
        <div style={L.heroContent}>
          <div style={L.eyebrow}>EL JADIDA · MAROC</div>
          <h1 style={L.heroTitle}>lineUp<span style={{ color: '#d4af37' }}>Barber</span></h1>
          <p style={L.heroSub}>Where grooming becomes an art form.</p>
          <p style={L.heroBy}>Master Barber — Soufiane</p>
          <div style={L.heroBtns}>
            <a href={waLink('Salam! Je voudrais réserver un rendez-vous.')} target="_blank" rel="noreferrer" style={L.heroBookBtn}>📲 Reserve via WhatsApp</a>
            <button style={L.heroViewBtn} onClick={() => scrollTo('services')}>View Services</button>
          </div>
        </div>
      </header>

      {/* ── VIBE STRIP ── */}
      <div style={L.vibeStrip}>
        <span>🎵 Lo-fi Beats Playing Live</span>
        <span style={L.dot}>·</span>
        <span>⚡ Walk-in & Reservation</span>
        <span style={L.dot}>·</span>
        <span>🕙 Open 9AM – 8PM</span>
        <span style={L.dot}>·</span>
        <span>📍 El Jadida Centre</span>
      </div>

      {/* ── STATS ── */}
      <section style={L.statsRow}>
        {[['500+', 'Clients Served'], ['3', 'Years Experience'], ['6', 'Signature Services'], ['4.9★', 'Client Rating']].map(([n, l]) => (
          <div key={l} style={L.statBox}>
            <div style={L.statNum}>{n}</div>
            <div style={L.statLabel}>{l}</div>
          </div>
        ))}
      </section>

      {/* ── SERVICES ── */}
      <section id="services" style={L.section}>
        <div style={L.sectionHead}>
          <div style={L.tag}>SERVICE MENU</div>
          <h2 style={L.sectionTitle}>Premium Grooming</h2>
        </div>

        <div style={L.tabs}>
          <button style={{ ...L.tab, ...(activeTab === 'standard' ? L.tabActive : {}) }} onClick={() => setActiveTab('standard')}>Standard</button>
          <button style={{ ...L.tab, ...(activeTab === 'premium' ? L.tabActive : {}) }} onClick={() => setActiveTab('premium')}>Premium Treatments</button>
        </div>

        <div style={L.serviceGrid}>
          {(activeTab === 'standard' ? standard : premium).map(s => (
            <div key={s.id} style={L.serviceCard} onClick={() => setSelectedService(s)}>
              <div style={L.serviceIcon}>{s.icon}</div>
              <div style={L.serviceName}>{s.name}</div>
              <div style={L.serviceDesc}>{s.desc}</div>
              <div style={L.serviceFooter}>
                <span style={L.servicePrice}>{s.price} DH</span>
                <span style={L.serviceDur}>⏱ {s.duration} min</span>
              </div>
              <a href={waLink(`Salam! Je voudrais réserver: ${s.name} (${s.price} DH)`)} target="_blank" rel="noreferrer" style={L.bookServiceBtn} onClick={e => e.stopPropagation()}>
                Book This →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICE MODAL ── */}
      {selectedService && (
        <div style={L.modalBg} onClick={() => setSelectedService(null)}>
          <div style={L.modal} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 48 }}>{selectedService.icon}</div>
            <h3 style={{ color: '#fff', marginBottom: 6 }}>{selectedService.name}</h3>
            <p style={{ color: '#a1a1aa', fontSize: 14 }}>{selectedService.desc}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', margin: '16px 0' }}>
              <span style={{ color: '#d4af37', fontSize: 22, fontWeight: 900 }}>{selectedService.price} DH</span>
              <span style={{ color: '#6e6e73', fontSize: 13 }}>⏱ {selectedService.duration} min</span>
            </div>
            <a href={waLink(`Salam! Je voudrais réserver: ${selectedService.name} (${selectedService.price} DH)`)} target="_blank" rel="noreferrer" style={L.heroBookBtn}>📲 Book on WhatsApp</a>
            <button style={{ ...L.heroViewBtn, marginTop: 8, width: '100%' }} onClick={() => setSelectedService(null)}>Close</button>
          </div>
        </div>
      )}

      {/* ── OFFER BANNER ── */}
      <div style={L.offerBanner}>
        <div style={L.offerEmoji}>🔥</div>
        <div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>Season Special Offer</div>
          <div style={{ color: '#86868b', fontSize: 12, marginTop: 3 }}>Book any Premium Treatment + Royal Pack → Get a free hair elixir session.</div>
        </div>
        <a href={waLink('Salam! Je voudrais profiter de l\'offre spéciale.')} target="_blank" rel="noreferrer" style={L.offerBtn}>Claim →</a>
      </div>

      {/* ── GALLERY ── */}
      <section id="gallery" style={L.section}>
        <div style={L.sectionHead}>
          <div style={L.tag}>PORTFOLIO</div>
          <h2 style={L.sectionTitle}>Signature Work</h2>
        </div>
        <div style={L.gallery}>
          {GALLERY.map((g, i) => (
            <div key={i} style={{ ...L.galleryItem, backgroundImage: `url(${g.url})` }} onClick={() => setLightboxImg(g)}>
              <div style={L.galleryOverlay}>
                <span style={L.galleryLabel}>{g.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── LIGHTBOX ── */}
      {lightboxImg && (
        <div style={L.lightboxBg} onClick={() => setLightboxImg(null)}>
          <img src={lightboxImg.url.replace('w=600', 'w=900')} alt={lightboxImg.label} style={L.lightboxImg} />
          <div style={{ color: '#d4af37', marginTop: 10, fontWeight: 700 }}>{lightboxImg.label}</div>
        </div>
      )}

      {/* ── CONTACT ── */}
      <section id="contact" style={L.section}>
        <div style={L.sectionHead}>
          <div style={L.tag}>CONTACT</div>
          <h2 style={L.sectionTitle}>Book Your Session</h2>
        </div>
        <div style={L.contactCard}>
          <p style={{ color: '#a1a1aa', textAlign: 'center', marginBottom: 20, fontSize: 14 }}>
            The fastest way to book is via WhatsApp. Send us your preferred time and service.
          </p>
          <a href={waLink('Salam Soufiane! Je voudrais prendre un rendez-vous.')} target="_blank" rel="noreferrer" style={L.waMainBtn}>
            <span style={{ fontSize: 22 }}>📲</span>
            <span>Chat with Soufiane on WhatsApp<br /><small style={{ fontWeight: 400, opacity: 0.7 }}>+212 625-227-146</small></span>
          </a>
          <div style={L.infoGrid}>
            <div style={L.infoBox}><div style={L.infoIcon}>📍</div><div style={L.infoText}>El Jadida, Maroc</div></div>
            <div style={L.infoBox}><div style={L.infoIcon}>🕙</div><div style={L.infoText}>9h00 – 20h00<br />Lun – Sam</div></div>
            <div style={L.infoBox}><div style={L.infoIcon}>💈</div><div style={L.infoText}>Walk-ins<br />Welcome</div></div>
            <div style={L.infoBox}><div style={L.infoIcon}>💳</div><div style={L.infoText}>Cash & Card<br />Accepted</div></div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={L.footer}>
        <div style={{ color: '#d4af37', fontWeight: 900, fontSize: 18, letterSpacing: 3 }}>lineUpBarber</div>
        <div style={{ color: '#6e6e73', fontSize: 11, marginTop: 6 }}>Master Barber Soufiane · El Jadida · {new Date().getFullYear()}</div>
        <button onClick={onEnterDash} style={L.hiddenDoor}>⚙</button>
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// 📊  DASHBOARD
// ═══════════════════════════════════════════════════════════
function Dashboard({ onBack }) {
  const [sales, setSales] = useState([
    { id: 1, service: '✂️ Luxury Haircut', price: 60, method: 'Cash', time: '09:30' },
    { id: 2, service: '👑 Royal Full Pack', price: 130, method: 'Card', time: '11:00' },
    { id: 3, service: '🧔 Beard Sculpting', price: 40, method: 'Cash', time: '12:15' },
  ]);
  const [bookings, setBookings] = useState([
    { id: 1, name: 'Amine El Alami', time: '14:30', service: '✂️ Luxury Haircut', done: false },
    { id: 2, name: 'Youssef Mansouri', time: '15:45', service: '🧔 Beard Sculpting', done: false },
    { id: 3, name: 'Hamza Benali', time: '17:00', service: '👑 Royal Full Pack', done: false },
  ]);
  const [chairOccupied, setChairOccupied] = useState(false);
  const [currentClient, setCurrentClient] = useState('');
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [bkName, setBkName] = useState('');
  const [bkTime, setBkTime] = useState('');
  const [bkService, setBkService] = useState(SERVICES[0].name);
  const [activeSection, setActiveSection] = useState('overview');
  const [now, setNow] = useState(timeNow());

  // Live clock
  useEffect(() => {
    const t = setInterval(() => setNow(timeNow()), 1000);
    return () => clearInterval(t);
  }, []);

  // Chair timer
  useEffect(() => {
    let t;
    if (timerRunning) t = setInterval(() => setTimerSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [timerRunning]);

  const fmtTimer = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const logSale = (service, price, method) => {
    setSales(prev => [{ id: Date.now(), service, price, method, time: timeNow() }, ...prev]);
  };

  const addBooking = () => {
    if (!bkName || !bkTime) return;
    setBookings(prev => [...prev, { id: Date.now(), name: bkName, time: bkTime, service: bkService, done: false }]);
    setBkName(''); setBkTime('');
  };

  const toggleDone = (id) => setBookings(prev => prev.map(b => b.id === id ? { ...b, done: !b.done } : b));
  const removeBooking = (id) => setBookings(prev => prev.filter(b => b.id !== id));

  const totalRevenue = sales.reduce((s, i) => s + i.price, 0);
  const cashTotal = sales.filter(s => s.method === 'Cash').reduce((s, i) => s + i.price, 0);
  const cardTotal = sales.filter(s => s.method === 'Card').reduce((s, i) => s + i.price, 0);
  const todayCount = sales.length;

  const startChair = (name) => {
    setCurrentClient(name);
    setChairOccupied(true);
    setTimerSeconds(0);
    setTimerRunning(true);
  };
  const endChair = () => {
    setChairOccupied(false);
    setTimerRunning(false);
    setCurrentClient('');
  };

  const sections = ['overview', 'register', 'bookings', 'menu'];

  return (
    <div style={D.page}>
      {/* ── DASH HEADER ── */}
      <header style={D.header}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={onBack} style={D.backBtn}>⬅ Client Site</button>
          <span style={{ color: '#d4af37', fontSize: 10, letterSpacing: 1 }}>🔒 PRIVATE CONSOLE</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 12 }}>
          <div>
            <h1 style={D.title}>L'ÉLITE MANAGER</h1>
            <p style={D.sub}>Soufiane · lineUpBarber</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: '#d4af37', fontSize: 20, fontWeight: 900 }}>{now}</div>
            <div style={{ color: '#6e6e73', fontSize: 10 }}>{todayStr()}</div>
          </div>
        </div>
      </header>

      {/* ── BOTTOM NAV ── */}
      <div style={D.bottomNav}>
        {[['overview', '📊', 'Overview'], ['register', '💰', 'Register'], ['bookings', '📅', 'Bookings'], ['menu', '🪒', 'Services']].map(([id, icon, label]) => (
          <button key={id} style={{ ...D.navBtn, ...(activeSection === id ? D.navBtnActive : {}) }} onClick={() => setActiveSection(id)}>
            <span>{icon}</span>
            <span style={{ fontSize: 9 }}>{label}</span>
          </button>
        ))}
      </div>

      <div style={D.content}>

        {/* ══ OVERVIEW ══ */}
        {activeSection === 'overview' && (
          <div>
            {/* Revenue Cards */}
            <div style={D.statsRow}>
              <div style={D.statCard}>
                <div style={D.statLabel}>Today's Revenue</div>
                <div style={D.statBig}>{totalRevenue} <span style={{ fontSize: 16 }}>DH</span></div>
              </div>
              <div style={D.statCard}>
                <div style={D.statLabel}>Clients Today</div>
                <div style={D.statBig}>{todayCount}</div>
              </div>
            </div>
            <div style={D.statsRow}>
              <div style={{ ...D.statCard, borderColor: '#1e4020' }}>
                <div style={D.statLabel}>💵 Cash</div>
                <div style={{ ...D.statBig, color: '#4ade80' }}>{cashTotal} DH</div>
              </div>
              <div style={{ ...D.statCard, borderColor: '#1a2340' }}>
                <div style={D.statLabel}>💳 Card</div>
                <div style={{ ...D.statBig, color: '#60a5fa' }}>{cardTotal} DH</div>
              </div>
            </div>

            {/* Chair Status */}
            <div style={{ ...D.card, borderColor: chairOccupied ? '#d4af37' : '#1c1c22' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ color: '#fff', fontWeight: 700 }}>⚡ Chair Status</span>
                <span style={{ ...D.badge, backgroundColor: chairOccupied ? '#d4af37' : '#222', color: chairOccupied ? '#000' : '#888' }}>
                  {chairOccupied ? '👑 IN SESSION' : '⏳ FREE'}
                </span>
              </div>
              {chairOccupied && (
                <div style={{ marginBottom: 10 }}>
                  <div style={{ color: '#d4af37', fontSize: 28, fontWeight: 900, letterSpacing: 2 }}>{fmtTimer(timerSeconds)}</div>
                  <div style={{ color: '#a1a1aa', fontSize: 12 }}>Client: {currentClient}</div>
                </div>
              )}
              {!chairOccupied ? (
                <div>
                  <div style={{ color: '#6e6e73', fontSize: 12, marginBottom: 8 }}>Select a booking to start session:</div>
                  {bookings.filter(b => !b.done).slice(0, 3).map(b => (
                    <button key={b.id} style={D.startBtn} onClick={() => startChair(b.name)}>
                      ▶ Start — {b.name} ({b.time})
                    </button>
                  ))}
                </div>
              ) : (
                <button style={D.endBtn} onClick={endChair}>✅ End Session</button>
              )}
            </div>

            {/* Upcoming */}
            <div style={D.card}>
              <div style={D.cardTitle}>📅 Next Up</div>
              {bookings.filter(b => !b.done).slice(0, 3).map(b => (
                <div key={b.id} style={D.apptRow}>
                  <div style={D.apptTime}>{b.time}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#fff', fontSize: 13 }}>{b.name}</div>
                    <div style={{ color: '#6e6e73', fontSize: 11 }}>{b.service}</div>
                  </div>
                  <button style={D.doneBtn} onClick={() => toggleDone(b.id)}>✓</button>
                </div>
              ))}
              {bookings.filter(b => !b.done).length === 0 && <div style={{ color: '#6e6e73', fontSize: 13 }}>No bookings pending.</div>}
            </div>

            {/* Recent Sales */}
            <div style={D.card}>
              <div style={D.cardTitle}>🧾 Recent Sales</div>
              {sales.slice(0, 5).map(s => (
                <div key={s.id} style={D.saleRow}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#fff', fontSize: 13 }}>{s.service}</div>
                    <div style={{ color: '#6e6e73', fontSize: 11 }}>{s.time} · {s.method}</div>
                  </div>
                  <span style={{ color: '#d4af37', fontWeight: 700 }}>{s.price} DH</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ REGISTER ══ */}
        {activeSection === 'register' && (
          <div>
            <div style={D.card}>
              <div style={D.cardTitle}>💰 Quick Register</div>
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ color: '#6e6e73', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>Total Today</div>
                <div style={{ color: '#d4af37', fontSize: 44, fontWeight: 900 }}>{totalRevenue}</div>
                <div style={{ color: '#6e6e73', fontSize: 13 }}>Moroccan Dirham</div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <div style={{ flex: 1, background: '#1e4020', borderRadius: 8, padding: '10px', textAlign: 'center' }}>
                  <div style={{ color: '#6e6e73', fontSize: 10 }}>CASH</div>
                  <div style={{ color: '#4ade80', fontWeight: 700 }}>{cashTotal} DH</div>
                </div>
                <div style={{ flex: 1, background: '#1a2340', borderRadius: 8, padding: '10px', textAlign: 'center' }}>
                  <div style={{ color: '#6e6e73', fontSize: 10 }}>CARD</div>
                  <div style={{ color: '#60a5fa', fontWeight: 700 }}>{cardTotal} DH</div>
                </div>
              </div>
            </div>

            <div style={D.card}>
              <div style={D.cardTitle}>⚡ Log a Sale</div>
              {SERVICES.map(s => (
                <div key={s.id} style={D.saleItem}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#fff', fontSize: 13 }}>{s.icon} {s.name}</div>
                    <div style={{ color: '#d4af37', fontSize: 12, fontWeight: 700 }}>{s.price} DH</div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={D.cashBtn} onClick={() => logSale(`${s.icon} ${s.name}`, s.price, 'Cash')}>💵</button>
                    <button style={D.cardBtn} onClick={() => logSale(`${s.icon} ${s.name}`, s.price, 'Card')}>💳</button>
                  </div>
                </div>
              ))}
            </div>

            <div style={D.card}>
              <div style={D.cardTitle}>🧾 Sales Log ({sales.length})</div>
              {sales.map(s => (
                <div key={s.id} style={D.saleRow}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#fff', fontSize: 13 }}>{s.service}</div>
                    <div style={{ color: '#6e6e73', fontSize: 11 }}>{s.time} · {s.method}</div>
                  </div>
                  <span style={{ color: '#d4af37', fontWeight: 700 }}>{s.price} DH</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ BOOKINGS ══ */}
        {activeSection === 'bookings' && (
          <div>
            <div style={D.card}>
              <div style={D.cardTitle}>➕ Add Booking</div>
              <input placeholder="Client name" value={bkName} onChange={e => setBkName(e.target.value)} style={D.input} />
              <input type="time" value={bkTime} onChange={e => setBkTime(e.target.value)} style={{ ...D.input, marginTop: 8 }} />
              <select value={bkService} onChange={e => setBkService(e.target.value)} style={{ ...D.input, marginTop: 8 }}>
                {SERVICES.map(s => <option key={s.id} value={s.name}>{s.icon} {s.name} — {s.price} DH</option>)}
              </select>
              <button style={D.goldBtn} onClick={addBooking}>Add to Schedule</button>
            </div>

            <div style={D.card}>
              <div style={D.cardTitle}>📅 Today's Schedule</div>
              {bookings.sort((a, b) => a.time.localeCompare(b.time)).map(b => (
                <div key={b.id} style={{ ...D.apptRow, opacity: b.done ? 0.4 : 1 }}>
                  <div style={D.apptTime}>{b.time}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: b.done ? '#6e6e73' : '#fff', fontSize: 13, textDecoration: b.done ? 'line-through' : 'none' }}>{b.name}</div>
                    <div style={{ color: '#6e6e73', fontSize: 11 }}>{b.service}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={D.doneBtn} onClick={() => toggleDone(b.id)}>{b.done ? '↩' : '✓'}</button>
                    <button style={D.delBtn} onClick={() => removeBooking(b.id)}>✕</button>
                  </div>
                </div>
              ))}
              {bookings.length === 0 && <div style={{ color: '#6e6e73', fontSize: 13 }}>No bookings yet.</div>}
            </div>

            <div style={D.card}>
              <div style={D.cardTitle}>📲 Send WhatsApp Reminder</div>
              {bookings.filter(b => !b.done).map(b => (
                <div key={b.id} style={D.apptRow}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#fff', fontSize: 13 }}>{b.name} · {b.time}</div>
                    <div style={{ color: '#6e6e73', fontSize: 11 }}>{b.service}</div>
                  </div>
                  <a href={waLink(`Salam ${b.name}! Rappel: vous avez un RDV chez lineUpBarber à ${b.time} pour ${b.service}.`)} target="_blank" rel="noreferrer" style={D.waBtn}>📲</a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ SERVICE MENU EDITOR ══ */}
        {activeSection === 'menu' && (
          <div>
            <div style={D.card}>
              <div style={D.cardTitle}>🪒 Service Catalog</div>
              {SERVICES.map(s => (
                <div key={s.id} style={D.menuRow}>
                  <div style={{ fontSize: 24 }}>{s.icon}</div>
                  <div style={{ flex: 1, paddingLeft: 10 }}>
                    <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>{s.name}</div>
                    <div style={{ color: '#6e6e73', fontSize: 11 }}>{s.desc}</div>
                    <div style={{ color: '#d4af37', fontSize: 12, marginTop: 3 }}>{s.price} DH · ⏱ {s.duration} min</div>
                  </div>
                  <a href={waLink(`Salam! Je voudrais réserver: ${s.name} (${s.price} DH)`)} target="_blank" rel="noreferrer" style={D.waBtn}>📲</a>
                </div>
              ))}
            </div>

            <div style={D.card}>
              <div style={D.cardTitle}>📊 Revenue by Service</div>
              {SERVICES.map(s => {
                const count = sales.filter(sale => sale.service.includes(s.name)).length;
                const rev = count * s.price;
                return (
                  <div key={s.id} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ color: '#a1a1aa', fontSize: 12 }}>{s.icon} {s.name}</span>
                      <span style={{ color: '#d4af37', fontSize: 12, fontWeight: 700 }}>{rev} DH ({count}x)</span>
                    </div>
                    <div style={{ background: '#1a1a22', borderRadius: 4, height: 6 }}>
                      <div style={{ background: '#d4af37', height: 6, borderRadius: 4, width: `${Math.min(100, (count / Math.max(1, sales.length)) * 100)}%`, transition: 'width 0.4s' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// 🔑  APP ROOT
// ═══════════════════════════════════════════════════════════
export default function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'dashboard'
  return view === 'landing'
    ? <LandingPage onEnterDash={() => setView('dashboard')} />
    : <Dashboard onBack={() => setView('landing')} />;
}

// ═══════════════════════════════════════════════════════════
// 🎨  STYLES
// ═══════════════════════════════════════════════════════════

const L = {
  page: { fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif", backgroundColor: '#070708', color: '#f5f5f7', minHeight: '100vh', overflowX: 'hidden' },
  nav: { position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.3s' },
  navLogo: { color: '#d4af37', fontWeight: 900, fontSize: 15, letterSpacing: 2 },
  navLinks: { display: 'flex', gap: 8, alignItems: 'center' },
  navBtn: { background: 'none', border: 'none', color: '#a1a1aa', fontSize: 12, cursor: 'pointer', padding: '6px 8px' },
  navWa: { background: '#25D366', color: '#000', borderRadius: 6, padding: '6px 12px', fontSize: 12, fontWeight: 700, textDecoration: 'none' },
  hero: { position: 'relative', height: '100vh', background: 'linear-gradient(180deg, #0a0a0c 0%, #070708 60%, #0a0a0c 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  heroOverlay: { position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.08) 0%, transparent 70%)' },
  heroContent: { position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 20px' },
  eyebrow: { color: '#d4af37', fontSize: 10, letterSpacing: 4, fontWeight: 700, marginBottom: 12 },
  heroTitle: { fontSize: 56, fontWeight: 900, letterSpacing: 6, margin: '0 0 8px 0', lineHeight: 1 },
  heroSub: { color: '#a1a1aa', fontSize: 16, margin: '0 0 6px 0', fontStyle: 'italic' },
  heroBy: { color: '#6e6e73', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 28 },
  heroBtns: { display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' },
  heroBookBtn: { background: '#25D366', color: '#000', padding: '13px 22px', borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: 'none', display: 'inline-block' },
  heroViewBtn: { background: 'transparent', border: '1px solid #333', color: '#fff', padding: '13px 22px', borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: 'pointer' },
  vibeStrip: { background: '#0d0d0f', borderTop: '1px solid #1a1a22', borderBottom: '1px solid #1a1a22', padding: '10px 20px', display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', fontSize: 11, color: '#a1a1aa' },
  dot: { color: '#333' },
  statsRow: { display: 'flex', padding: '30px 20px 0 20px', gap: 12 },
  statBox: { flex: 1, textAlign: 'center', padding: '16px 0', borderBottom: '2px solid #1a1a22' },
  statNum: { color: '#d4af37', fontSize: 22, fontWeight: 900 },
  statLabel: { color: '#6e6e73', fontSize: 10, marginTop: 2 },
  section: { padding: '50px 20px' },
  sectionHead: { marginBottom: 24 },
  tag: { color: '#d4af37', fontSize: 9, letterSpacing: 3, fontWeight: 700, marginBottom: 6 },
  sectionTitle: { color: '#fff', fontSize: 26, fontWeight: 900, margin: 0 },
  tabs: { display: 'flex', gap: 8, marginBottom: 20, background: '#131316', padding: 4, borderRadius: 10 },
  tab: { flex: 1, background: 'none', border: 'none', color: '#6e6e73', padding: '8px 12px', borderRadius: 7, fontSize: 13, cursor: 'pointer', fontWeight: 600 },
  tabActive: { background: '#1c1c22', color: '#d4af37' },
  serviceGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  serviceCard: { background: '#131316', border: '1px solid #1c1c22', borderRadius: 14, padding: 14, cursor: 'pointer', transition: 'border-color 0.2s' },
  serviceIcon: { fontSize: 28, marginBottom: 6 },
  serviceName: { color: '#fff', fontWeight: 700, fontSize: 13, marginBottom: 4 },
  serviceDesc: { color: '#6e6e73', fontSize: 11, lineHeight: 1.5, marginBottom: 10 },
  serviceFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  servicePrice: { color: '#d4af37', fontWeight: 900, fontSize: 16 },
  serviceDur: { color: '#6e6e73', fontSize: 10 },
  bookServiceBtn: { display: 'block', background: '#25D366', color: '#000', textAlign: 'center', padding: '7px', borderRadius: 7, fontSize: 12, fontWeight: 700, textDecoration: 'none' },
  offerBanner: { margin: '0 20px 30px 20px', background: 'linear-gradient(135deg, #131316, #0d0d0f)', border: '1px solid #d4af37', borderRadius: 12, padding: '16px 14px', display: 'flex', gap: 12, alignItems: 'center' },
  offerEmoji: { fontSize: 28 },
  offerBtn: { background: '#d4af37', color: '#000', padding: '8px 14px', borderRadius: 7, fontSize: 12, fontWeight: 700, textDecoration: 'none', whiteSpace: 'nowrap' },
  gallery: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 },
  galleryItem: { height: 140, borderRadius: 12, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', overflow: 'hidden', cursor: 'pointer' },
  galleryOverlay: { position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)', display: 'flex', alignItems: 'flex-end', padding: 10 },
  galleryLabel: { color: '#fff', fontSize: 11, fontWeight: 700 },
  contactCard: { background: '#131316', border: '1px solid #1c1c22', borderRadius: 14, padding: 20 },
  waMainBtn: { background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, padding: '16px 20px', borderRadius: 12, color: '#000', fontWeight: 700, fontSize: 14, textDecoration: 'none', marginBottom: 20 },
  infoGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 },
  infoBox: { background: '#0d0d0f', border: '1px solid #1a1a22', borderRadius: 10, padding: '12px 10px', textAlign: 'center' },
  infoIcon: { fontSize: 20, marginBottom: 4 },
  infoText: { color: '#a1a1aa', fontSize: 11, lineHeight: 1.5 },
  footer: { borderTop: '1px solid #1a1a22', padding: '30px 20px', textAlign: 'center' },
  hiddenDoor: { background: 'none', border: 'none', color: '#131316', cursor: 'pointer', fontSize: 16, marginTop: 10 },
  modalBg: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 },
  modal: { background: '#131316', border: '1px solid #1c1c22', borderRadius: 16, padding: 24, maxWidth: 340, width: '100%', textAlign: 'center' },
  lightboxBg: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)', zIndex: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20, cursor: 'pointer' },
  lightboxImg: { maxWidth: '100%', maxHeight: '80vh', borderRadius: 12, objectFit: 'contain' },
};

const D = {
  page: { fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif", backgroundColor: '#0a0a0c', color: '#f5f5f7', minHeight: '100vh', paddingBottom: 80 },
  header: { padding: '16px', borderBottom: '1px solid #1a1a22', position: 'sticky', top: 0, background: '#0a0a0c', zIndex: 10 },
  title: { margin: '8px 0 0 0', fontSize: 20, fontWeight: 900, color: '#fff', letterSpacing: 2 },
  sub: { margin: '2px 0 0 0', fontSize: 10, color: '#d4af37', textTransform: 'uppercase', letterSpacing: 1 },
  backBtn: { background: 'none', border: '1px solid #222', color: '#86868b', padding: '5px 10px', borderRadius: 6, fontSize: 11, cursor: 'pointer' },
  bottomNav: { position: 'fixed', bottom: 0, left: 0, right: 0, background: '#0d0d0f', borderTop: '1px solid #1a1a22', display: 'flex', zIndex: 20 },
  navBtn: { flex: 1, background: 'none', border: 'none', color: '#6e6e73', padding: '10px 4px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, fontSize: 16 },
  navBtnActive: { color: '#d4af37', borderTop: '2px solid #d4af37' },
  content: { padding: 16 },
  card: { background: '#131316', border: '1px solid #1c1c22', borderRadius: 14, padding: 16, marginBottom: 14 },
  cardTitle: { color: '#fff', fontSize: 14, fontWeight: 700, marginBottom: 12 },
  statsRow: { display: 'flex', gap: 10, marginBottom: 12 },
  statCard: { flex: 1, background: '#131316', border: '1px solid #1c1c22', borderRadius: 12, padding: '12px 10px' },
  statLabel: { color: '#6e6e73', fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5 },
  statBig: { color: '#d4af37', fontSize: 28, fontWeight: 900, marginTop: 4 },
  badge: { padding: '4px 8px', borderRadius: 4, fontSize: 10, fontWeight: 700 },
  apptRow: { display: 'flex', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #16161a', gap: 10 },
  apptTime: { color: '#d4af37', fontWeight: 700, fontSize: 13, minWidth: 36 },
  saleRow: { display: 'flex', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid #16161a' },
  saleItem: { display: 'flex', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #16161a' },
  menuRow: { display: 'flex', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #16161a' },
  input: { background: '#1a1a22', border: '1px solid #262632', color: '#fff', padding: '11px 12px', borderRadius: 8, fontSize: 13, outline: 'none', width: '100%', boxSizing: 'border-box' },
  goldBtn: { background: '#d4af37', color: '#000', border: 'none', padding: '12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', width: '100%', marginTop: 10, fontSize: 14 },
  startBtn: { display: 'block', width: '100%', background: '#1e2e1a', border: '1px solid #2a4020', color: '#4ade80', padding: '9px 12px', borderRadius: 7, fontSize: 12, cursor: 'pointer', marginBottom: 6, textAlign: 'left' },
  endBtn: { width: '100%', background: '#2a1a1a', border: '1px solid #4a2020', color: '#f87171', padding: '10px', borderRadius: 7, cursor: 'pointer', fontWeight: 700, fontSize: 13 },
  doneBtn: { background: '#1e2e1a', border: 'none', color: '#4ade80', width: 28, height: 28, borderRadius: 6, cursor: 'pointer', fontSize: 13, fontWeight: 700 },
  delBtn: { background: '#2a1a1a', border: 'none', color: '#f87171', width: 28, height: 28, borderRadius: 6, cursor: 'pointer', fontSize: 12 },
  cashBtn: { background: '#1e2e1a', border: 'none', color: '#4ade80', padding: '8px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 16 },
  cardBtn: { background: '#1a2340', border: 'none', color: '#60a5fa', padding: '8px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 16 },
  waBtn: { background: '#1a2e1a', border: '1px solid #254025', color: '#25D366', padding: '7px 12px', borderRadius: 7, fontSize: 16, textDecoration: 'none', display: 'flex', alignItems: 'center' },
};
