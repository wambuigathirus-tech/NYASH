import { useState, useEffect, useRef } from "react";
import "./App.css";
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const INTRO_TEXT = ["NYASH", "PORTFOLIO"];
const OUTRO_TEXT = ["NYANGARI", "MACHARIA"];

export default function App() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [showIntro, setShowIntro] = useState(true);
  const [introLeaving, setIntroLeaving] = useState(false);
  const [buttonReady, setButtonReady] = useState(false);
  const [introText, setIntroText] = useState(INTRO_TEXT);
  const [showNotes, setShowNotes] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [promoIndex, setPromoIndex] = useState(0);

  const audioRef = useRef(null);
  const cardsRef = useRef([]);
  const notesTimeout = useRef(null);
  const exitTimeout = useRef(null);
  const promoStartX = useRef(null);
  const introTitleRef = useRef(null);

  const roles = [
    "Spoken Word Storyteller",
    "Cinematic Performance Artist",
    "Acoustic Voice",
    "Community Educator",
    "Curator of Activist Ritual",
  ];

  const promoImages = [
    "/images/Promo images/B&W Floetry Performer Imag es-15.jpg",
    "/images/Promo images/Floetry Performer Imag es-49.jpg",
    "/images/Promo images/Floetry Performer Imag es-56.jpg",
    "/images/Promo images/IMG_9770.jpg",
    "/images/Promo images/IMG_9860.jpg",
    "/images/Promo images/IMG_9897.JPG",
    "/images/Promo images/IMG_9901.JPG",
    "/images/Promo images/Nyash.jpg",
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setButtonReady(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const handleEnter = () => {
    if (!buttonReady) return;

    setShowNotes(true);
    setIntroText(OUTRO_TEXT);
    setIntroLeaving(true);
    audioRef.current?.play();

    clearTimeout(notesTimeout.current);
    clearTimeout(exitTimeout.current);

    notesTimeout.current = setTimeout(() => {
      setShowNotes(false);
    }, 1200);

    exitTimeout.current = setTimeout(() => {
      setShowIntro(false);
    }, 2400);
  };

  /* 🌊 SMOOTH SCROLL */
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08 });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  /* 🎬 SCROLL ANIMATION */
  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 80,
        scale: 0.95,
        duration: 1,
        delay: i * 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        },
      });
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPromoIndex((current) => (current + 1) % promoImages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [promoImages.length]);

  const handlePromoPointerDown = (event) => {
    promoStartX.current = event.clientX;
  };

  const handlePromoPointerUp = (event) => {
    if (promoStartX.current === null) return;

    const diff = event.clientX - promoStartX.current;
    const threshold = 40;

    if (Math.abs(diff) > threshold) {
      setPromoIndex((current) => {
        if (diff > 0) {
          return (current - 1 + promoImages.length) % promoImages.length;
        }
        return (current + 1) % promoImages.length;
      });
    }

    promoStartX.current = null;
  };

  /* 🎥 VIDEOS */

  /* 🎭 SHOWS */
  const shows = [
    {
      title: "KASHFA",
      meta: "Nairobi — KitFest 2025",
      desc: "Exploration of gender-based violence.",
      image: [
        "/images/KASHFA/STC-10.jpg",
        "/images/KASHFA/STC-14.jpg",
        "/images/KASHFA/STC-15.jpg",
        "/images/KASHFA/STC-16.jpg",
        "/images/KASHFA/STC-3.jpg",
        "/images/KASHFA/STC-4.jpg",
        "/images/KASHFA/STC-7.jpg",
        "/images/KASHFA/STC-8.jpg",
      ],
      video: "/videos/kashfa-preview.mp4",
    },
    {
      title: "LUST CARGO",
      meta: "Nakuru — Oct 2025",
      desc: "Performance on abuse in homes.",
      image: "/images/scar_poetry_7556256486813371659.webp",
      video: "/videos/lust-cargo-preview.mp4",
    },
    {
      title: "SEVEN DEADLY SUM’THINGS",
      meta: "Nairobi — Nov 2024",
      desc: "Reimagining societal flaws.",
      image: "/images/THE SEVEN DEADLY SUM THINGS SHOW! On November 15th, Camilla, Nyash, Chioniso, and Ochiko will pe.jpg",
      video: "/videos/seven-deadly-preview.mp4",
    },
  ];

  /* 🎸 INTRO SCREEN */
  useEffect(() => {
    if (showIntro && introTitleRef.current) {
      gsap.to(introTitleRef.current, {
        scale: 1.05,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "power1.inOut",
      });
    }
  }, [showIntro]);
  if (showIntro) {
    return (
      <div className={`intro ${introLeaving ? "fade-out" : ""}`}>
        <audio ref={audioRef} src="/audio/guitar.mp3" />

        <div className="strings">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="string"></div>
          ))}
        </div>

        <div className="intro-center">
          <h1 ref={introTitleRef} className="intro-title">
            {introText.map((line, idx) => (
              <span key={idx} className="intro-line">
                {line}
              </span>
            ))}
          </h1>

          <button
            type="button"
            className={`intro-button ${buttonReady ? "visible" : ""}`}
            onClick={handleEnter}
          >
            Tap to Strum & Enter
          </button>

          {showNotes && (
            <div className="music-notes">
              <span>♪</span>
              <span>♫</span>
              <span>♬</span>
            </div>
          )}
        </div>

        <div className="intro-footer">
          <a
            className="intro-spotify-btn"
            href="https://open.spotify.com/artist/5qCYcPWkfomuj7sbbObycC"
            target="_blank"
            rel="noreferrer"
          >
            Listen on Spotify
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <section className="hero">
        <div className="hero-copy">
          <h1 className="title">
            NYANGARI
            <span className="hero-line-break" />
            MACHARIA
          </h1>
          <p className="hero-caption">Spoken word, music, activism — a cinematic voice for change.</p>
          <p className="subtitle">A bold storyteller who turns personal memory into powerful performance and invites audiences into the margins.</p>

          <div className="hero-role-dropdown">
            <button
              type="button"
              className="role-toggle"
              onClick={() => setRoleOpen((open) => !open)}
            >
              Explore Roles
              <span className={`role-arrow ${roleOpen ? "open" : ""}`}>▼</span>
            </button>
            <div className={`role-menu ${roleOpen ? "open" : ""}`}>
              {roles.map((role) => (
                <div key={role} className="role-item">
                  {role}
                </div>
              ))}
            </div>
          </div>

          <div className="hero-actions">
            <a href="#about">About</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#performances">Performances</a>
            <a href="#reach-out">Reach Out</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </section>

      <section className="promo-section">
        <div className="promo-header">
          <h2>Promo Images</h2>
          <div className="promo-nav">
            <button type="button" onClick={() => setPromoIndex((prev) => (prev - 1 + promoImages.length) % promoImages.length)}>
              Prev
            </button>
            <span>{promoIndex + 1} / {promoImages.length}</span>
            <button type="button" onClick={() => setPromoIndex((prev) => (prev + 1) % promoImages.length)}>
              Next
            </button>
          </div>
        </div>

        <div
          className="promo-carousel"
          onPointerDown={handlePromoPointerDown}
          onPointerUp={handlePromoPointerUp}
        >
          {promoImages.map((src, index) => (
            <div key={src} className={`promo-slide ${index === promoIndex ? "active" : ""}`}>
              <img src={src} alt={`Promo ${index + 1}`} loading="lazy" />
            </div>
          ))}
        </div>

        <div className="promo-dots">
          {promoImages.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`promo-dot ${idx === promoIndex ? "active" : ""}`}
              onClick={() => setPromoIndex(idx)}
              aria-label={`Go to promo image ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      <section className="bio-section" id="about">
        <h2>About</h2>
        <p className="hero-quote">“My stage is a space for truth, tenderness, and transformation — where stories become medicine.”</p>
        <p>
          (Nyash) is a spoken word performing artist, writer, educator, and acoustic guitarist who uses her art as a voice for the marginalized.
          With a background in Literature and Leadership and her day to day work that involves community enlightenment, Nyash fuses artistic expression and activism to handle current social ills such as gender-based violence.
        </p>
        <p>
          Nyash is driven to effect change through her work, her shows and collaborations. She has successfully been on panels that speak to the end of femicide and the role of art in speaking to social ills.
          She has curated concept shows and featured in literary festivals, events and concepts that have been key in driving social change through art and advocacy.
        </p>
        <p>
          As a firm believer in the transformative power of art, Nyash continues to work with diverse communities, bridging the gap between awareness and accountability.
          Through her, she is driven to foster a world where dignity, justice, and equity are not just ideals but lived realities.
          Nyash is the 2022 Poets You Should Know slam champion.
        </p>
      </section>

      <section id="portfolio" className="section">
        <h2>Portfolio</h2>
        <p>
          A curated selection of spoken word pieces, acoustic sessions, and
          cinematic showcases designed to present Nyash’s movement through music,
          text, and live theatre.
        </p>
      </section>

      <section id="performances" className="section">
        <h2>Performances</h2>
        <ul className="performance-list">
          <li>Kashfa — Nairobi, KitFest 2025</li>
          <li>Lust Cargo — Nakuru, October 2025</li>
          <li>Seven Deadly Sum’things — Nairobi, November 2024</li>
          <li>Live festival showcases across East Africa</li>
        </ul>
      </section>

      <section id="reach-out" className="section">
        <h2>Reach Out</h2>
        <p>Have a question or want to collaborate? Feel free to ask anything!</p>
        <a
          className="send-email-button"
          href="https://mail.google.com/mail/?view=cm&fs=1&to=nyashcreative@gmail.com&su=Inquiry%20from%20Nyash%20Portfolio"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Compose an email to Nyash in Gmail"
        >
          Send an Email
        </a>
      </section>

      <section id="contact" className="section contact-section">
        <h2>Contact</h2>
        <p>
          For bookings, collaborations, and press inquiries, reach out via email
          or connect through the platforms below.
        </p>
        <p className="contact-detail">
          Email: <a href="mailto:nyashcreative@gmail.com">nyashcreative@gmail.com</a>
        </p>
        <p className="contact-detail">
          Instagram: <a href="https://instagram.com/nyash_poet" target="_blank" rel="noreferrer">@nyash_poet</a>
        </p>
      </section>

      <footer className="footer">
        <div className="qr-card">
          <img src="/images/linktree-qr.svg" alt="Linktree QR code" />
          <div className="qr-copy">
            <p>Scan to visit Nyash's Linktree</p>
            <a href="https://linktr.ee/nyash_poet" target="_blank" rel="noreferrer">
              linktr.ee/nyash_poet
            </a>
          </div>
        </div>
      </footer>

      <div className="spotify-float">
        <iframe
          title="Spotify"
          src="https://open.spotify.com/embed/artist/5qCYcPWkfomuj7sbbObycC"
          allow="autoplay; encrypted-media"
        ></iframe>
      </div>

      {/* 🎭 SHOW CARDS */}
      <div className="card-grid">
        {shows.map((show, i) => (
          <div
            key={i}
            className="show-card"
            ref={(el) => (cardsRef.current[i] = el)}
          >
            <img src={Array.isArray(show.image) ? show.image[0] : show.image} className="card-image" />

            <video
              src={show.video}
              className="card-video"
              muted
              loop
              playsInline
              onMouseEnter={(e) => e.target.play()}
              onMouseLeave={(e) => {
                e.target.pause();
                e.target.currentTime = 0;
              }}
            />

            <div className="overlay">
              <h3>{show.title}</h3>
              <p className="meta">{show.meta}</p>
              <p>{show.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 🎥 MODAL */}
      {activeVideo && (
        <div className="modal" onClick={() => setActiveVideo(null)}>
          <video src={activeVideo} controls autoPlay />
        </div>
      )}
    </div>
  );
}