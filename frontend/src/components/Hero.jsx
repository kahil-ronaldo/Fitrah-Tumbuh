const photos = [
  '/optimized/1.webp',
  '/optimized/2.webp',
  '/optimized/3.webp',
  '/optimized/4.webp',
  '/optimized/8.webp',
  '/optimized/10.webp',
  '/optimized/11.webp',
  '/optimized/12.webp',
  '/optimized/13.webp',
  '/optimized/14.webp',
  '/optimized/16.webp',
  '/optimized/17.webp',
  '/optimized/18.webp',
  '/optimized/19.webp',
  '/optimized/20.webp'
]

export default function Hero({ navigate }) {
  return (
    <section className="hero-section-wrapper">
      <div id="beranda" className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow" style={{ color: 'var(--color-brand-brown)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 800, marginBottom: '12px', display: 'inline-block' }}>
            Apa itu Fitrah Tumbuh?
          </span>
          <h1>
            <span className="highlight-fitrah">Bertumbuh dalam Fitrah,</span><br />
            <span className="highlight-sesama">Bergerak untuk Sesama.</span>
          </h1>
          <p className="hero-text">
            Ruang belajar dan pengembangan potensi bagi keluarga, pemuda, pekerja, dan komunitas untuk tumbuh, berkarya, serta memberikan manfaat bagi lingkungan sekitar.
          </p>
          <div className="hero-buttons">
            <a href="#program" className="button" onClick={(e) => { e.preventDefault(); navigate('program'); }}>
              Lihat Program <span>→</span>
            </a>
            <a href="#services" className="text-button" onClick={(e) => { e.preventDefault(); navigate('services'); }}>
              Konsultasi <b>→</b>
            </a>
          </div>
        </div>

        <div className="editorial-collage heart" aria-label="Kolase kegiatan belajar anak dan komunitas">
          {photos.map((photo, index) => (
            <img
              className={`photo-${index + 1}`}
              key={photo}
              src={photo}
              alt="Kegiatan belajar Fitrah Tumbuh"
            />
          ))}
        </div>
      </div>

      <div className="wave-divider">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C150,100 350,20 500,60 C650,100 850,20 1000,60 C1150,100 1200,80 1200,80 L1200,120 L0,120 Z" className="shape-fill"></path>
        </svg>
      </div>
    </section>
  )
}
