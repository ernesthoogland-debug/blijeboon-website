<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blije Boon Coffee | Rotterdam</title>
  <meta name="description" content="Blije Boon is een Rotterdam-based koffiebedrijf met specialty koffie abonnementen voor kantoren, tuktuk events & catering, en groothandel.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Montserrat+Alternates:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&display=swap" rel="stylesheet">
  <link rel="icon" href="favicon.ico" type="image/x-icon">
  <link rel="stylesheet" href="style.css">
  <style>
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: flex-end; padding: 0 var(--section-px) 6rem; position: relative; overflow: hidden; }
    .hero-bg { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(8,5,1,0.25) 0%, rgba(8,5,1,0.65) 55%, rgba(8,5,1,1) 100%), url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1800&q=80') center/cover no-repeat; filter: sepia(35%) contrast(1.1); }
    .hero-badge { display: inline-flex; align-items: center; gap: 0.5rem; background: rgba(201,168,76,0.12); border: 1px solid rgba(201,168,76,0.35); color: var(--gold-light); font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase; padding: 0.4rem 1rem; margin-bottom: 1.5rem; width: fit-content; position: relative; animation: fadeUp 0.8s ease both; }
    .hero h1 { font-size: clamp(3rem, 7vw, 6.5rem); color: var(--white); position: relative; animation: fadeUp 0.8s 0.15s ease both; max-width: 900px; }
    .hero h1 .gold { color: var(--gold); }
    .hero-sub { font-size: 1.05rem; color: var(--gold-light); font-weight: 300; font-style: italic; margin-top: 1.2rem; max-width: 520px; position: relative; animation: fadeUp 0.8s 0.3s ease both; }
    .hero-actions { display: flex; gap: 1rem; margin-top: 2.5rem; position: relative; animation: fadeUp 0.8s 0.45s ease both; flex-wrap: wrap; }
    .pijlers { background: var(--espresso); }
    .pijlers-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-top: 3.5rem; }
    .pijler-card { background: rgba(8,5,1,0.55); border: 1px solid rgba(201,168,76,0.12); padding: 3rem 2.5rem; text-decoration: none; display: block; position: relative; overflow: hidden; transition: border-color 0.3s, transform 0.3s; }
    .pijler-card:hover { border-color: rgba(201,168,76,0.45); transform: translateY(-4px); }
    .pijler-card::after { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--gold), transparent); opacity: 0; transition: opacity 0.3s; }
    .pijler-card:hover::after { opacity: 1; }
    .pijler-icon { font-size: 2.2rem; margin-bottom: 1.5rem; display: block; }
    .pijler-num { font-size: 0.65rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--gold); font-weight: 700; margin-bottom: 0.5rem; }
    .pijler-card h3 { font-size: 1.15rem; color: var(--cream); margin-bottom: 0.8rem; text-transform: uppercase; letter-spacing: 0.06em; }
    .pijler-card p { font-size: 0.86rem; color: rgba(248,240,221,0.62); line-height: 1.7; margin-bottom: 1.5rem; text-transform: none; letter-spacing: 0; }
    .pijler-link { font-size: 0.74rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); font-weight: 700; }
    .pijler-link::after { content: ' →'; }
    .over-ons { background: var(--black); }
    .over-ons-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 6rem; align-items: center; }
    .over-ons-image { position: relative; aspect-ratio: 4/5; overflow: hidden; }
    .over-ons-image img { width: 100%; height: 100%; object-fit: cover; filter: sepia(30%) contrast(1.1); }
    .over-ons-image::after { content: ''; position: absolute; inset: 0; border: 1px solid rgba(201,168,76,0.25); pointer-events: none; }
    .over-ons-quote { font-size: 1.3rem; font-style: italic; font-weight: 300; color: var(--gold-light); line-height: 1.5; margin-bottom: 2rem; border-left: 2px solid var(--gold); padding-left: 1.5rem; }
    .over-ons-text { font-size: 0.9rem; color: rgba(248,240,221,0.68); line-height: 1.85; margin-bottom: 1.5rem; }
    .stats { background: var(--dark-brown); padding: 4rem var(--section-px); }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; }
    .stat-item { padding: 2.5rem 2rem; background: rgba(8,5,1,0.3); text-align: center; }
    .stat-number { font-size: clamp(2.2rem, 4vw, 3.5rem); font-weight: 700; color: var(--gold); line-height: 1; margin-bottom: 0.5rem; font-family: var(--font-display); }
    .stat-label { font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(248,240,221,0.6); font-weight: 600; }
    .groothandel-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 2px; margin-top: 2.5rem; }
    .blend-card { padding: 2rem; background: rgba(8,5,1,0.5); border: 1px solid rgba(201,168,76,0.12); }
    .blend-name { font-size: 0.7rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); font-weight: 700; margin-bottom: 0.6rem; }
    .blend-price { font-size: 1.6rem; font-weight: 700; color: var(--cream); font-family: var(--font-display); margin-bottom: 0.3rem; }
    .blend-desc { font-size: 0.82rem; color: rgba(248,240,221,0.6); }
    @media (max-width: 900px) { .pijlers-grid { grid-template-columns: 1fr; } .over-ons-inner { grid-template-columns: 1fr; gap: 3rem; } .stats-grid { grid-template-columns: repeat(2,1fr); } .groothandel-grid { grid-template-columns: 1fr; } }
  </style>
</head>
<body>

  <nav>
    <a href="index.html" class="nav-logo">
      <svg viewBox="0 0 60 60" fill="none">
        <ellipse cx="30" cy="30" rx="22" ry="14" stroke="#c9a84c" stroke-width="2.5" fill="none"/>
        <ellipse cx="30" cy="30" rx="10" ry="6" stroke="#c9a84c" stroke-width="2" fill="none"/>
        <path d="M8 30 Q30 50 52 30" stroke="#c9a84c" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>
      <span class="nav-logo-text">Blije<br>Boon</span>
    </a>
    <ul class="nav-links">
      <li><a href="abonnementen.html">Abonnementen</a></li>
      <li><a href="events.html">Events</a></li>
      <li><a href="#groothandel">Groothandel</a></li>
      <li><a href="#over-ons">Over ons</a></li>
      <li><a href="events.html#contact" class="nav-cta">Boek nu</a></li>
    </ul>
    <button class="nav-hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
  </nav>

  <div class="hero">
    <div class="hero-bg"></div>
    <span class="hero-badge">☕ Rotterdam · Specialty Coffee</span>
    <h1>Koffie met<br><span class="gold">karakter</span></h1>
    <p class="hero-sub">Van kantoorabonnement tot tuktuk op locatie — Blije Boon brengt barista-kwaliteit naar waar jij bent.</p>
    <div class="hero-actions">
      <a href="abonnementen.html" class="btn-primary">Koffie voor uw kantoor</a>
      <a href="events.html" class="btn-secondary">Events & catering</a>
    </div>
  </div>

  <hr class="gold-rule">

  <section class="pijlers">
    <div class="section-label">Wat we doen</div>
    <h2 class="section-title">Drie pijlers,<br><span class="gold">één merk</span></h2>
    <div class="pijlers-grid fade-up">
      <a href="abonnementen.html" class="pijler-card">
        <span class="pijler-icon">🏢</span>
        <p class="pijler-num">01 — Abonnementen</p>
        <h3>Kantoor Koffie</h3>
        <p>Verse specialty koffiebonen geleverd aan uw kantoor, inclusief refurbished espressomachine en barista trainingen.</p>
        <span class="pijler-link">Bekijk abonnementen</span>
      </a>
      <a href="events.html" class="pijler-card">
        <span class="pijler-icon">🛺</span>
        <p class="pijler-num">02 — Events & Catering</p>
        <h3>Tuktuk & Mobiele Bar</h3>
        <p>De iconische Piaggio Apé of inklapbare mobiele koffiebar op uw locatie. Volledig zelfvoorzienend, binnen 5 minuten operationeel.</p>
        <span class="pijler-link">Bekijk events</span>
      </a>
      <a href="#groothandel" class="pijler-card">
        <span class="pijler-icon">📦</span>
        <p class="pijler-num">03 — Groothandel</p>
        <h3>Wholesale</h3>
        <p>Verse koffiebonen in bulk voor horeca, zorg en retail. Private label mogelijk. Flexibele volumes en scherpe marges.</p>
        <span class="pijler-link">Meer informatie</span>
      </a>
    </div>
  </section>

  <hr class="gold-rule">

  <section class="stats">
    <div class="stats-grid fade-up">
      <div class="stat-item"><p class="stat-number">293</p><p class="stat-label">Orders in 2025</p></div>
      <div class="stat-item"><p class="stat-number">79</p><p class="stat-label">Zakelijke klanten</p></div>
      <div class="stat-item"><p class="stat-number">3</p><p class="stat-label">Pijlers</p></div>
      <div class="stat-item"><p class="stat-number">010</p><p class="stat-label">Rotterdam</p></div>
    </div>
  </section>

  <hr class="gold-rule">

  <section class="over-ons" id="over-ons">
    <div class="over-ons-inner">
      <div class="over-ons-image fade-up">
        <img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80" alt="Blije Boon barista">
      </div>
      <div class="fade-up">
        <div class="section-label">Ons verhaal</div>
        <h2 class="section-title">Geboren uit<br><span class="gold">passie</span></h2>
        <p class="over-ons-quote">"Every bean counts, as long as it's happy."</p>
        <p class="over-ons-text">Blije Boon is ontstaan vanuit een liefde voor reizen, gastvrijheid en goede koffie. Na jaren van avonturen — van Zuid-Amerika tot Australië — besloot Ernest zijn droom waar te maken: een koffiebedrijf met karakter, verankerd in Rotterdam.</p>
        <p class="over-ons-text">Wij werken met refurbished machines, directe handelsrelaties en een sociaal hart. Want koffie smaakt beter als ze ook goed doet.</p>
        <a href="#contact" class="btn-secondary">Neem contact op</a>
      </div>
    </div>
  </section>

  <hr class="gold-rule">

  <section id="groothandel" style="background: var(--espresso);">
    <div class="section-label">Groothandel</div>
    <h2 class="section-title">Koffie in bulk,<br><span class="gold">op maat</span></h2>
    <p class="section-body">Vers gebrand, op bestelling verpakt. Voor horeca, zorg, retail en kantoren die volume nodig hebben. Private label en specifieke smaakprofielen zijn mogelijk.</p>
    <div class="groothandel-grid fade-up">
      <div class="blend-card"><p class="blend-name">TukTuk Blend</p><p class="blend-price">€ 20,75/kg</p><p class="blend-desc">Hazelnoot, chocolade & frisse citrus · vanaf 8 kg</p></div>
      <div class="blend-card"><p class="blend-name">Primero Direct Trade</p><p class="blend-price">€ 23,25/kg</p><p class="blend-desc">75% Arabica / 25% Robusta · volle body · vanaf 8 kg</p></div>
      <div class="blend-card"><p class="blend-name">Bio Mexico Single Origin</p><p class="blend-price">€ 25,50/kg</p><p class="blend-desc">Biologisch gecertificeerd · zacht & rond · vanaf 8 kg</p></div>
    </div>
    <div style="margin-top:2rem;"><a href="mailto:info@blijeboon.com" class="btn-primary">Vraag groothandelsofferte aan</a></div>
  </section>

  <hr class="gold-rule">

  <section class="cta-banner" id="contact">
    <h2>Laten we kennismaken</h2>
    <p>Een kopje koffie is altijd het begin van iets moois.</p>
    <div class="cta-actions">
      <a href="mailto:info@blijeboon.com" class="btn-primary">Stuur een bericht</a>
      <a href="tel:0617068587" class="btn-secondary">Bel ons direct</a>
    </div>
    <div class="cta-contacts">
      <div class="cta-contact-item"><span class="label">Email</span><span class="value">info@blijeboon.com</span></div>
      <div class="cta-contact-item"><span class="label">Telefoon</span><span class="value">06-17068587</span></div>
      <div class="cta-contact-item"><span class="label">Adres</span><span class="value">Kemperpad 41, Rotterdam</span></div>
      <div class="cta-contact-item"><span class="label">KvK</span><span class="value">93026072</span></div>
    </div>
  </section>

  <footer class="site-footer">
    <div class="footer-grid">
      <div>
        <p class="footer-brand-name">Blije Boon</p>
        <p class="footer-brand-desc">Rotterdam-based koffiebedrijf met drie pijlers: kantoorabonnementen, tuktuk events & catering, en groothandel. Specialty koffie met karakter.</p>
      </div>
      <div class="footer-col"><h4>Diensten</h4><ul><li><a href="abonnementen.html">Kantoor Abonnementen</a></li><li><a href="events.html">Events & Catering</a></li><li><a href="#groothandel">Groothandel</a></li></ul></div>
      <div class="footer-col"><h4>Bedrijf</h4><ul><li><a href="#over-ons">Over ons</a></li><li><a href="#contact">Contact</a></li></ul></div>
      <div class="footer-col"><h4>Volg ons</h4><ul><li><a href="#">Instagram</a></li><li><a href="#">LinkedIn</a></li></ul></div>
    </div>
    <div class="footer-bottom">
      <span class="footer-copy">© 2026 Blije Boon · KvK 93026072 · BTW NL004997079B24</span>
      <span class="footer-copy">Kemperpad 41 · 3052 VR Rotterdam</span>
    </div>
  </footer>

  <script src="main.js"></script>
</body>
</html>
