<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Kantoor Koffie Abonnementen | Blije Boon Rotterdam</title>
<meta name="description" content="Specialty koffie voor uw kantoor. Vers gebrand, maandelijks geleverd. Inclusief refurbished espressomachines en barista trainingen.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Montserrat+Alternates:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&display=swap" rel="stylesheet">
<link rel="icon" href="favicon.ico" type="image/x-icon">
<link rel="stylesheet" href="style.css">
<style>
/* ── PAGE-SPECIFIC HERO ── */
.page-hero {
  min-height: 62vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0 var(--section-px) 5rem;
  position: relative;
  overflow: hidden;
}
.page-hero-bg {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to bottom, rgba(8,5,1,0.3) 0%, rgba(8,5,1,0.72) 55%, rgba(8,5,1,1) 100%),
    url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80') center/cover no-repeat;
  filter: sepia(40%) contrast(1.1);
}
.page-hero h1 { font-size: clamp(2.5rem,5vw,5rem); color: var(--white); position: relative; animation: fadeUp 0.8s ease both; }
.page-hero h1 .gold { color: var(--gold); }
.page-hero p { font-size: 1rem; color: var(--gold-light); font-weight: 300; font-style: italic; margin-top: 1rem; max-width: 520px; position: relative; animation: fadeUp 0.8s 0.2s ease both; }

/* ── PAKKETTEN ── */
.pakketten-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 2px; margin-top: 3.5rem; }
.pakket { border: 1px solid rgba(201,168,76,0.15); overflow: hidden; transition: border-color 0.25s, transform 0.25s; }
.pakket:hover { border-color: rgba(201,168,76,0.5); transform: translateY(-4px); }
.pakket-header { padding: 2.5rem 2.5rem 2rem; }
.pakket-header.h-dark    { background: var(--dark-brown); }
.pakket-header.h-darker  { background: var(--espresso); }
.pakket-header.h-gold    { background: var(--gold); }
.pakket-tag { font-size: 0.7rem; letter-spacing: 0.18em; text-transform: uppercase; font-weight: 700; color: var(--gold-light); margin-bottom: 0.5rem; }
.pakket-header.h-gold .pakket-tag { color: var(--espresso); }
.pakket-price { font-size: 2.6rem; font-weight: 700; color: var(--white); line-height: 1; margin-bottom: 0.3rem; }
.pakket-header.h-gold .pakket-price { color: var(--black); }
.pakket-note { font-size: 0.78rem; color: rgba(248,240,221,0.5); font-style: italic; }
.pakket-header.h-gold .pakket-note { color: rgba(8,5,1,0.5); }
.pakket-body { padding: 2rem 2.5rem; background: rgba(8,5,1,0.5); }
.pakket-body ul { list-style: none; display: flex; flex-direction: column; gap: 0.65rem; }
.pakket-body li { display: flex; align-items: flex-start; gap: 0.65rem; font-size: 0.85rem; color: var(--cream); line-height: 1.45; }
.pakket-body li .ck { color: var(--gold); font-weight: 700; flex-shrink: 0; }
.pakket-cta { display: block; width: 100%; text-align: center; margin-top: 1.5rem; }

/* ── DIENSTEN ── */
.diensten-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 2px; margin-top: 3rem; }
.dienst { background: rgba(8,5,1,0.5); border: 1px solid rgba(201,168,76,0.1); padding: 2.5rem; transition: border-color 0.25s; }
.dienst:hover { border-color: rgba(201,168,76,0.4); }
.dienst-icon { font-size: 1.8rem; margin-bottom: 1rem; }
.dienst h3 { font-size: 0.88rem; color: var(--gold); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 0.7rem; }
.dienst p { font-size: 0.85rem; color: rgba(248,240,221,0.68); line-height: 1.75; }

/* ── KOFFIE KAARTEN ── */
.koffie-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 2px; margin-top: 2.5rem; }
.koffie-card { padding: 2.5rem; background: rgba(8,5,1,0.5); border: 1px solid rgba(201,168,76,0.12); transition: border-color 0.25s; }
.koffie-card:hover { border-color: rgba(201,168,76,0.4); }
.koffie-naam { font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); font-weight: 700; margin-bottom: 0.6rem; }
.koffie-prijs { font-size: 1.6rem; font-weight: 700; color: var(--cream); margin-bottom: 0.5rem; }
.koffie-prijs span { font-size: 0.72rem; font-weight: 400; color: rgba(248,240,221,0.45); }
.koffie-desc { font-size: 0.83rem; color: rgba(248,240,221,0.62); line-height: 1.7; }

/* ── KLANTEN ── */
.klanten-strip { background: var(--espresso); padding: 4rem var(--section-px); text-align: center; }
.klanten-strip .strip-label { font-size: 0.7rem; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(248,240,221,0.4); margin-bottom: 2rem; }
.klanten-list { display: flex; justify-content: center; align-items: center; gap: 3rem; flex-wrap: wrap; }
.klant-naam { font-size: 0.85rem; font-weight: 700; letter-spacing: 0.08em; color: rgba(248,240,221,0.5); text-transform: uppercase; transition: color 0.2s; }
.klant-naam:hover { color: var(--gold-light); }

@media (max-width: 960px) {
  .page-hero { padding: 0 var(--section-px) 4rem; }
  .pakketten-grid { grid-template-columns: 1fr; }
  .diensten-grid { grid-template-columns: 1fr; }
  .koffie-grid { grid-template-columns: 1fr; }
  .klanten-list { gap: 1.5rem; }
}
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
    <li><a href="abonnementen.html" class="active">Abonnementen</a></li>
    <li><a href="events.html">Events & Catering</a></li>
    <li><a href="index.html#groothandel">Groothandel</a></li>
    <li><a href="index.html#over-ons">Over ons</a></li>
    <li><a href="#contact" class="nav-cta">Offerte aanvragen</a></li>
  </ul>
  <button class="nav-hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
</nav>

<!-- HERO -->
<div class="page-hero">
  <div class="page-hero-bg"></div>
  <span class="hero-badge" style="position:relative; animation: fadeUp 0.8s ease both;">🏢 Rotterdam · Kantoor Koffie</span>
  <h1>Kantoor Koffie<br><span class="gold">op Abonnement</span></h1>
  <p>Specialty koffie voor uw team — vers gebrand, persoonlijk geleverd, altijd de juiste maat voor uw organisatie.</p>
</div>

<hr class="gold-rule">

<!-- PAKKETTEN -->
<section style="background: var(--black);">
  <div class="section-label">Kies uw pakket</div>
  <h2 class="section-title">Flexibel,<br><span class="gold">op maat.</span></h2>
  <p class="section-body">Alle pakketten zijn flexibel samen te stellen. Geen verborgen kosten, geen minimale looptijd. Gewoon goede koffie voor uw kantoor.</p>

  <div class="pakketten-grid fade-up">

    <div class="pakket">
      <div class="pakket-header h-dark">
        <p class="pakket-tag">Starter</p>
        <p class="pakket-price">Op maat</p>
        <p class="pakket-note">excl. BTW · maandelijks opzegbaar</p>
      </div>
      <div class="pakket-body">
        <ul>
          <li><span class="ck">✓</span>Specialty koffiebonen naar keuze</li>
          <li><span class="ck">✓</span>Maandelijkse bezorging in Rotterdam</li>
          <li><span class="ck">✓</span>Flexibele hoeveelheid op verbruik</li>
          <li><span class="ck">✓</span>Volgende werkdag bezorgd in regio Rotterdam</li>
          <li><span class="ck">✓</span>Persoonlijk contact & advies</li>
        </ul>
        <a href="#contact" class="btn-secondary pakket-cta">Offerte aanvragen</a>
      </div>
    </div>

    <div class="pakket">
      <div class="pakket-header h-darker">
        <p class="pakket-tag">Pro · Meest gekozen</p>
        <p class="pakket-price">Op maat</p>
        <p class="pakket-note">excl. BTW · inclusief machine</p>
      </div>
      <div class="pakket-body">
        <ul>
          <li><span class="ck">✓</span>Alles uit Starter</li>
          <li><span class="ck">✓</span>Refurbished espressomachine (circulair)</li>
          <li><span class="ck">✓</span>Inclusief plaatsing en installatie</li>
          <li><span class="ck">✓</span>Technisch onderhoud en service</li>
          <li><span class="ck">✓</span>Terugkoopgarantie op machine</li>
          <li><span class="ck">✓</span>Accessoires: kopjes, filters, melk & suiker</li>
        </ul>
        <a href="#contact" class="btn-primary pakket-cta">Offerte aanvragen</a>
      </div>
    </div>

    <div class="pakket">
      <div class="pakket-header h-gold">
        <p class="pakket-tag">Premium</p>
        <p class="pakket-price">Op maat</p>
        <p class="pakket-note">excl. BTW · volledig ontzorgd</p>
      </div>
      <div class="pakket-body">
        <ul>
          <li><span class="ck">✓</span>Alles uit Pro</li>
          <li><span class="ck">✓</span>Maandelijkse barista-training voor uw team</li>
          <li><span class="ck">✓</span>Gepersonaliseerde koffiekaart voor uw kantoor</li>
          <li><span class="ck">✓</span>Branded verpakkingen met uw logo</li>
          <li><span class="ck">✓</span>Barista-uren op locatie (v.a. € 25,- p/u)</li>
          <li><span class="ck">✓</span>10% korting op alle event-boekingen</li>
        </ul>
        <a href="#contact" class="btn-secondary pakket-cta" style="border-color:rgba(201,168,76,0.5);color:var(--gold);">Offerte aanvragen</a>
      </div>
    </div>

  </div>
</section>

<hr class="gold-rule">

<!-- DIENSTEN -->
<section style="background: var(--espresso);">
  <div class="section-label">Aanvullende diensten</div>
  <h2 class="section-title">Alles voor<br><span class="gold">de perfecte kop.</span></h2>

  <div class="diensten-grid fade-up">
    <div class="dienst">
      <span class="dienst-icon">🔧</span>
      <h3>Refurbished Espressomachines</h3>
      <p>Wij reviseren espressomachines in eigen beheer — circulair, met sociale impact. Inclusief plaatsing, installatie en terugkoopgarantie. Vanaf € 2.550,- excl. BTW.</p>
    </div>
    <div class="dienst">
      <span class="dienst-icon">👨‍🍳</span>
      <h3>Barista Trainingen</h3>
      <p>Professionele barista-training voor uw medewerkers: espresso, melktechnieken en consistentie. Elke 6 weken of op aanvraag. Alleen in regio Rotterdam.</p>
    </div>
    <div class="dienst">
      <span class="dienst-icon">⚙️</span>
      <h3>Service & Onderhoud</h3>
      <p>Technisch onderhoud, snelle reparaties en advies bij nieuwe of gebruikte machines. Wij zorgen dat uw koffie-setup altijd optimaal functioneert.</p>
    </div>
    <div class="dienst">
      <span class="dienst-icon">🏷</span>
      <h3>Branding & Personalisatie</h3>
      <p>Gepersonaliseerde koffiekopjes, bedrukte verpakkingen met uw logo, en op maat gemaakte koffiekaarten. Uw merk, onze koffie.</p>
    </div>
  </div>
</section>

<hr class="gold-rule">

<!-- KLANTEN -->
<div class="klanten-strip fade-up">
  <p class="strip-label">Zij gingen ons al voor</p>
  <div class="klanten-list">
    <span class="klant-naam">NouJij!</span>
    <span class="klant-naam">Alphatron Marine</span>
    <span class="klant-naam">Swisscom DevOps Center</span>
    <span class="klant-naam">+ 76 andere klanten</span>
  </div>
</div>

<hr class="gold-rule">

<!-- ONZE KOFFIE -->
<section style="background: var(--black);">
  <div class="section-label">Onze koffie</div>
  <h2 class="section-title">Vers gebrand,<br><span class="gold">op bestelling.</span></h2>
  <p class="section-body" style="margin-bottom: 3rem;">Al onze koffie wordt vers gebrand, op bestelling verpakt en geleverd met aandacht voor smaak, herkomst en consistentie.</p>

  <div class="koffie-grid fade-up">
    <div class="koffie-card">
      <p class="koffie-naam">TukTuk Blend</p>
      <p class="koffie-prijs">€ 20,75 <span>/kg · v.a. 8 kg</span></p>
      <p class="koffie-desc">Hazelnoot · Chocolade · Frisse citrus<br>Brazilië, Guatemala, Colombia & Togo<br>Ideaal voor espresso, cappuccino & filter</p>
    </div>
    <div class="koffie-card">
      <p class="koffie-naam">Primero Direct Trade</p>
      <p class="koffie-prijs">€ 23,25 <span>/kg · v.a. 8 kg</span></p>
      <p class="koffie-desc">75% Arabica · 25% Robusta<br>Brazilië, Honduras & Vietnam<br>Volle body, stabiele crema</p>
    </div>
    <div class="koffie-card">
      <p class="koffie-naam">Bio Mexico Single Origin</p>
      <p class="koffie-prijs">€ 25,50 <span>/kg · v.a. 8 kg</span></p>
      <p class="koffie-desc">Zacht en rond · Biologisch gecertificeerd<br>Mexico Single Origin<br>Populair in zorg, onderwijs & duurzame org.</p>
    </div>
  </div>
</section>

<hr class="gold-rule">

<!-- CTA -->
<section class="cta-banner" id="contact">
  <h2>Vraag een offerte aan</h2>
  <p>Wij maken een voorstel op maat — afgestemd op uw verbruik, uw team en uw budget.</p>
  <div class="cta-actions">
    <a href="mailto:info@blijeboon.com" class="btn-primary">Stuur een bericht</a>
    <a href="tel:0617068587" class="btn-secondary">Bel ons: 06-17068587</a>
  </div>
  <div class="cta-contacts">
    <div class="cta-contact-item"><span class="label">Email</span><span class="value">info@blijeboon.com</span></div>
    <div class="cta-contact-item"><span class="label">Telefoon</span><span class="value">06-17068587</span></div>
    <div class="cta-contact-item"><span class="label">Bezorging</span><span class="value">Volgende werkdag · regio Rotterdam</span></div>
  </div>
</section>

<footer class="site-footer">
  <div class="footer-grid">
    <div>
      <p class="footer-brand-name">Blije Boon</p>
      <p class="footer-brand-desc">Rotterdam-based koffiebedrijf met drie pijlers: kantoorabonnementen, tuktuk events & catering, en groothandel. Specialty koffie met karakter.</p>
    </div>
    <div class="footer-col"><h4>Diensten</h4><ul>
      <li><a href="abonnementen.html">Kantoor Abonnementen</a></li>
      <li><a href="events.html">Events & Catering</a></li>
      <li><a href="index.html#groothandel">Groothandel</a></li>
    </ul></div>
    <div class="footer-col"><h4>Bedrijf</h4><ul>
      <li><a href="index.html#over-ons">Over ons</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul></div>
    <div class="footer-col"><h4>Volg ons</h4><ul>
      <li><a href="https://instagram.com/blijeboon" target="_blank">Instagram</a></li>
      <li><a href="https://linkedin.com/company/blijeboon" target="_blank">LinkedIn</a></li>
    </ul></div>
  </div>
  <div class="footer-bottom">
    <span class="footer-copy">© 2026 Blije Boon · KvK 93026072 · BTW NL004997079B24</span>
    <span class="footer-copy">Kemperpad 41 · 3052 VR Rotterdam</span>
  </div>
</footer>

<script src="main.js"></script>
</body>
</html>
