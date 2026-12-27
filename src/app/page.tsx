"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { gsap, registerGsapPlugins, ScrollTrigger } from "@/lib/animation/gsap";
import { CircularTestimonials } from "@/components/ui/circular-testimonials";
import { illustrativeTestimonials } from "@/data/testimonials";

const mclaren = "/assets/automotive/WhatsApp Image 2026-12-27 at 9.36.13 AM.jpeg";
const ferrari = "/assets/automotive/WhatsApp Image 2026-12-27 at 9.36.13 AM (1).jpeg";
const audi = "/assets/automotive/WhatsApp Image 2026-12-27 at 9.36.12 AM.jpeg";
const editorial = {
  architecture: "/assets/automotive/editorial-architecture-supercar.jpg",
  blue: "/assets/automotive/editorial-blue-supercar.jpg",
  detail: "/assets/automotive/editorial-detail-road.jpg",
  ferrari: "/assets/automotive/editorial-ferrari-motion.jpg",
  mclaren: "/assets/automotive/editorial-mclaren-studio.jpg",
  performance: "/assets/automotive/editorial-mercedes-front.jpg",
  night: "/assets/automotive/editorial-night-coupe.jpg",
  porsche: "/assets/automotive/editorial-porsche-road.jpg",
  red: "/assets/automotive/editorial-red-coupe.jpg",
  studio: "/assets/automotive/editorial-studio-supercar.jpg",
  sunset: "/assets/automotive/editorial-sunset-coupe.jpg",
  supercar: "/assets/automotive/editorial-supercar-road.jpg",
};

const navItems = [
  ["Experience", "experience"],
  ["Performance", "performance"],
  ["Craft", "craft"],
];

export default function Home() {
  const root = useRef<HTMLElement>(null);
  const scrollProgress = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("top");
  const reduceMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      setMenuOpen(false);
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), reduceMotion ? 0 : 1050);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      if (scrollProgress.current) scrollProgress.current.style.transform = `scaleY(${progress})`;
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-15% 0% -60% 0%", threshold: 0 }
    );

    document.querySelectorAll<HTMLElement>("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    let cancelled = false;
    let context: ReturnType<typeof gsap.context> | undefined;

    const setup = async () => {
      const images = Array.from(root.current?.querySelectorAll<HTMLImageElement>("img") ?? []);
      await Promise.all(images.map(async (image) => {
        if (!image.complete) await new Promise<void>((resolve) => {
          image.addEventListener("load", () => resolve(), { once: true });
          image.addEventListener("error", () => resolve(), { once: true });
        });
        if (image.decode) await image.decode().catch(() => undefined);
      }));
      await document.fonts?.ready;
      if (cancelled || !root.current) return;

      registerGsapPlugins();
      context = gsap.context(() => {
        gsap.from(".site-header", { y: -24, opacity: 0, duration: 0.9, delay: 1.05, ease: "power3.out" });
        gsap.from(".hero-kicker", { y: 24, opacity: 0, duration: 0.8, delay: 0.15 });
        gsap.from(".hero-title span", { yPercent: 110, duration: 1.1, stagger: 0.08, ease: "power4.out", delay: 0.25 });

        const heroTimeline = gsap.timeline({
          scrollTrigger: { trigger: ".hero", start: "top top", end: "+=85%", scrub: 1, pin: true, anticipatePin: 1 },
        });
        heroTimeline
          .to(".hero-vehicle-plane", { xPercent: 8, yPercent: 4, scale: 1.06, ease: "none" }, 0)
          .to(".hero-model-watermark", { xPercent: -58, scale: 1.12, ease: "none" }, 0)
          .to(".hero-title", { xPercent: -8, yPercent: 18, ease: "none" }, 0)
          .to(".hero-information, .hero-section-labels", { opacity: 0.25, xPercent: 12, ease: "none" }, 0)
          .to(".hero-image-wrap", { scale: 1.08, yPercent: 3, ease: "none" }, 0);

        gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
          gsap.from(element, {
            y: 50,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 82%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>(".image-drift").forEach((element) => {
          if (element.closest(".chapter-sequence") || element.closest(".contrast-story")) return;
          gsap.to(element, {
            yPercent: -7,
            ease: "none",
            scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: 1 },
          });
        });

        ScrollTrigger.matchMedia({
          "(min-width: 901px)": function contrastDesktop() {
            const contrastTimeline = gsap.timeline({
              scrollTrigger: { trigger: ".contrast-story", start: "top top", end: "+=100vh", scrub: 1 },
            });
            contrastTimeline
              .to(".contrast-panel-left", { left: "0%", width: "50%", ease: "none" }, 0)
              .to(".contrast-panel-right", { right: "0%", width: "50%", ease: "none" }, 0)
              .fromTo(".contrast-word", { letterSpacing: ".02em", opacity: 0.12 }, { letterSpacing: ".16em", opacity: 0.32, ease: "none" }, 0)
              .fromTo(".contrast-copy", { yPercent: 18, opacity: 0.72 }, { yPercent: 0, opacity: 1, ease: "none" }, 0);
          },
          "(max-width: 900px)": function contrastMobile() {
            const contrastTimeline = gsap.timeline({
              scrollTrigger: { trigger: ".contrast-story", start: "top top", end: "+=90vh", scrub: 1 },
            });
            contrastTimeline
              .to(".contrast-panel-left", { left: "7%", width: "86%", ease: "none" }, 0)
              .to(".contrast-panel-right", { right: "7%", width: "86%", ease: "none" }, 0);
          },
        });

        ScrollTrigger.matchMedia({
          "(min-width: 901px)": function desktopMotion() {
            const track = document.querySelector<HTMLElement>(".chapter-track");
            if (!track) return;
            const distance = Math.max(0, track.scrollWidth - window.innerWidth);
            const finalHold = Math.round(window.innerHeight * 1.5);
            const sequence = gsap.timeline({
              scrollTrigger: {
                trigger: ".chapter-sequence",
                start: "top top",
                end: `+=${distance + finalHold}px`,
                scrub: 1,
                pin: true,
                pinSpacing: true,
              },
            });
            sequence
              .to(track, { x: -distance, duration: distance, ease: "none" }, 0)
              .to(track, { x: -distance, duration: finalHold, ease: "none" }, distance);
          },
        });
      }, root);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    void setup();
    return () => {
      cancelled = true;
      context?.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [reduceMotion]);

  return (
    <main ref={root}>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
            aria-hidden="true"
          >
            <motion.span
              initial={{ letterSpacing: ".45em", opacity: 0 }}
              animate={{ letterSpacing: ".22em", opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              SUPPOSE
            </motion.span>
            <i />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="scroll-progress" aria-hidden="true"><div ref={scrollProgress} /></div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Suppose Luxury Automotive, home">
          <span>SUPPOSE</span>
          <small>LUXURY AUTOMOTIVE</small>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a
              href={`#${id}`}
              key={id}
              onClick={(event) => {
                event.preventDefault();
                scrollToSection(id);
              }}
              className={activeSection === id ? "active" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="header-link" href="#contact">Private enquiry</a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
        </button>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              {navItems.map(([label, id]) => (
                <a
                  href={`#${id}`}
                  key={id}
                  onClick={() => setMenuOpen(false)}
                  className={activeSection === id ? "active" : undefined}
                >
                  {label}
                </a>
              ))}
              <a href="#contact" onClick={() => setMenuOpen(false)}>Private enquiry</a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-image-wrap" aria-hidden="true" />
        <div className="hero-shade" />
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-model-watermark" aria-hidden="true">720S</div>
        <div className="hero-vehicle-plane">
          <Image src={mclaren} alt="White McLaren 720S in a dark studio setting" fill priority sizes="(max-width: 900px) 92vw, 68vw" />
          <span>SUPPOSE / FEATURED FORM 01</span>
        </div>
        <div className="hero-content">
          <p className="hero-kicker">720 S / A study in velocity</p>
          <h1 className="hero-title" id="hero-title">
            <span>MCLAREN</span>
            <span>720S</span>
          </h1>
          <div className="hero-actions">
            <a className="button button-light" href="#experience">Discover the experience</a>
            <a className="text-link" href="#performance">Explore performance <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <aside className="hero-information" aria-label="Vehicle overview">
          <p className="hero-information-kicker">Suppose / featured form</p>
          <p className="hero-information-copy">A white McLaren 720S, presented as a study in proportion, speed and sculpted motion.</p>
          <dl>
            <div><dt>Form</dt><dd>01</dd></div>
            <div><dt>Motion</dt><dd>02</dd></div>
            <div><dt>Craft</dt><dd>03</dd></div>
          </dl>
        </aside>
        <nav className="hero-section-labels" aria-label="Featured sections">
          <a href="#experience"><span>01</span> Experience</a>
          <a href="#performance"><span>02</span> Performance</a>
          <a href="#craft"><span>03</span> Craft</a>
        </nav>
        <div className="hero-index" aria-hidden="true">
          <span>01</span><i /><span>03</span>
        </div>
      </section>

      <section className="manifesto section-pad" id="experience">
        <div className="section-label reveal">The proposition</div>
        <h2 className="manifesto-title reveal">Automotive emotion,<br />engineered with intention.</h2>
        <div className="manifesto-copy reveal">
          <p>We conceive extraordinary machines around a singular idea: technology should feel as compelling as it performs.</p>
          <a className="line-link" href="#performance">Our philosophy <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="cinematic-reveal" id="cinematic" aria-labelledby="cinematic-title">
        <div className="cinematic-media">
          <Image className="image-drift" src={editorial.mclaren} alt="Silver McLaren performance car in an architectural environment" fill sizes="100vw" />
        </div>
        <div className="cinematic-copy reveal">
          <p className="eyebrow">Form follows motion</p>
          <h2 id="cinematic-title">Presence before<br />velocity.</h2>
        </div>
      </section>

      <section className="performance" id="performance" aria-labelledby="performance-title">
        <div className="performance-media">
          <Image className="image-drift" src={ferrari} alt="Orange Ferrari in a dramatic performance setting" fill sizes="(max-width: 900px) 100vw, 72vw" />
        </div>
        <div className="performance-panel reveal">
          <p className="eyebrow">Performance / 01</p>
          <h2 id="performance-title">Force, shaped by control.</h2>
          <p>Every surface directs air. Every response is calibrated. Performance becomes most powerful when it feels effortless.</p>
          <dl>
            <div><dt>Response</dt><dd>Immediate</dd></div>
            <div><dt>Character</dt><dd>Unmistakable</dd></div>
            <div><dt>Intent</dt><dd>Absolute</dd></div>
          </dl>
        </div>
      </section>

      <section className="road-story" id="road-story">
        <div className="road-story-heading reveal">
          <p className="eyebrow">Open road / 02</p>
          <h2>A machine measured in movement.</h2>
        </div>
        <div className="road-story-primary">
          <Image className="image-drift" src={editorial.porsche} alt="Black performance car moving on an open road" fill sizes="(max-width: 900px) 100vw, 78vw" />
        </div>
        <div className="road-story-secondary reveal">
          <Image src={editorial.red} alt="Orange Lamborghini in a dramatic forest setting" fill sizes="(max-width: 900px) 80vw, 35vw" />
        </div>
      </section>

      <section className="craft section-pad" id="craft">
        <div className="craft-heading reveal">
          <p className="eyebrow">Design / Craftsmanship</p>
          <h2>Precision you can feel.</h2>
        </div>
        <div className="craft-grid">
          <div className="craft-image">
            <Image className="image-drift" src={audi} alt="Orange Audi performance coupe in a dark studio setting" fill sizes="(max-width: 900px) 100vw, 58vw" />
          </div>
          <div className="craft-copy reveal">
            <span className="craft-number">02</span>
            <h3>Sculpted by air,<br />finished by hand.</h3>
            <p>Muscular proportions meet exacting surface finish. The result is visual tension resolved with restraint.</p>
            <a className="line-link" href="#contact">Explore the atelier <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="detail-gallery" id="details" aria-labelledby="detail-title">
        <div className="detail-heading reveal">
          <p className="eyebrow">Engineering / Details</p>
          <h2 id="detail-title">The exceptional lives in the details.</h2>
        </div>
        <div className="detail-composition">
          <article className="detail-primary reveal">
            <Image className="image-drift" src={editorial.detail} alt="Front detail of a premium performance car at night" fill sizes="(max-width: 900px) 100vw, 48vw" />
            <span>Character / 01</span>
          </article>
          <div className="detail-annotation reveal">
            <p className="eyebrow">Observed in light</p>
            <p>Line, surface and illumination resolve into a single gesture.</p>
          </div>
          <article className="detail-secondary reveal">
            <Image className="image-drift" src={editorial.night} alt="Performance car illuminated on a city street" fill sizes="(max-width: 900px) 100vw, 52vw" />
            <span>Light / 02</span>
          </article>
          <article className="detail-tertiary reveal">
            <Image className="image-drift" src={editorial.blue} alt="Blue performance car in a dramatic desert landscape" fill sizes="(max-width: 900px) 100vw, 52vw" />
            <span>Response / 03</span>
          </article>
        </div>
      </section>

      <section className="contrast-story" id="contrast" aria-labelledby="contrast-title">
        <div className="contrast-sticky">
          <div className="contrast-ground" />
          <div className="contrast-panel contrast-panel-left">
            <Image className="image-drift" src={editorial.architecture} alt="Dark performance coupe in an architectural setting" fill sizes="62vw" />
            <span>01 / Restraint</span>
          </div>
          <div className="contrast-panel contrast-panel-right">
            <Image className="image-drift" src={editorial.red} alt="Orange Lamborghini in a dramatic forest setting" fill sizes="62vw" />
            <span>02 / Release</span>
          </div>
          <p className="contrast-word" aria-hidden="true">CONTRAST</p>
          <div className="contrast-copy">
            <p className="eyebrow">Two expressions / one conviction</p>
            <h2 id="contrast-title">Engineered for contrast.</h2>
          </div>
        </div>
      </section>

      <section className="chapter-sequence" id="chapters" aria-label="Automotive visual chapters">
        <div className="chapter-track">
        {[editorial.ferrari, editorial.sunset, editorial.studio, editorial.performance].map((src, index) => (
          <article className="chapter-panel" key={src}>
            <Image className="image-drift" src={src} alt="" fill sizes="25vw" />
            <div>
              <span>Chapter {String(index + 1).padStart(2, "0")}</span>
              <h3>{["Velocity", "Dusk", "Stance", "Presence"][index]}</h3>
            </div>
          </article>
        ))}
        </div>
      </section>

      <section className="philosophy" id="philosophy">
        <div className="philosophy-orbit" aria-hidden="true" />
        <div className="philosophy-inner reveal">
          <p className="eyebrow">Suppose / 03</p>
          <h2>Not simply transportation.<br />A measure of possibility.</h2>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      <section className="testimonials-section" id="testimonials" aria-labelledby="testimonials-title">
        <div className="testimonials-heading">
          <p className="eyebrow">Illustrative perspective</p>
          <h2 id="testimonials-title">A conversation about what matters.</h2>
        </div>
        <CircularTestimonials testimonials={illustrativeTestimonials} />
      </section>

      <section className="contact section-pad" id="contact">
        <p className="eyebrow reveal">Private appointments</p>
        <h2 className="reveal">Begin a conversation.</h2>
        <a className="button button-dark reveal" href="mailto:private@suppose-automotive.com">Make a private enquiry</a>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span>SUPPOSE</span>
          <small>LUXURY AUTOMOTIVE</small>
        </a>
        <div className="footer-links">
          <a href="#experience">Experience</a>
          <a href="#performance">Performance</a>
          <a href="#craft">Craft</a>
        </div>
        <p>© 2026 Suppose Luxury Automotive</p>
        <p className="footer-credit">MADE WITH <span>S H I A M</span></p>
      </footer>
    </main>
  );
}
