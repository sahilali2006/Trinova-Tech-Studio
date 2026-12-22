"use client";
import BrandMark from "./BrandMark";
import ContactIcon from "./ContactIcon";
import ServiceDetails from "./ServiceDetails";
import Footer from "./Footer";
import Contact from "./Contact";
import Process from "./Process";
import WebsitePreview from "./WebsitePreview";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { services as englishServices, projects, hindi, whatsapp } from "./data";

function GlowCursor() {
  const cursor = useRef(null);

  useEffect(() => {
    const dot = cursor.current;
    function hide() {
      dot.hidden = true;
    }
    function move(event) {
      if (event.pointerType !== "mouse") return hide();
      dot.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      dot.classList.toggle("interactive", !!event.target.closest("a, button"));
      dot.hidden = false;
    }
    document.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);

  return <div className="glow-cursor" ref={cursor} hidden aria-hidden="true" />;
}

function Preferences({ hi, onLanguage }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const dark = ready && resolvedTheme === "dark";
  const label = dark ? (hi ? "लाइट मोड" : "Light mode") : (hi ? "डार्क मोड" : "Dark mode");
  return (
    <div className="preferences">
      <button className="language" lang={hi ? "en" : "hi"} onClick={onLanguage}
        aria-label={hi ? "Switch to English" : "हिंदी में देखें"}>{hi ? "EN" : "हिंदी"}</button>
      <button className="toggle" aria-label={label} title={label}
        onClick={() => setTheme(dark ? "light" : "dark")}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {dark ? <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </> : <path d="M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z" />}
        </svg>
      </button>
    </div>
  );
}

function MobileServices({ services, hi }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="mobile-services">
      {services.map(([name, description], i) => {
        const expanded = open === i;
        const message = hi
          ? `नमस्ते Trinova Tech Studio, मुझे ${name} के बारे में जानकारी चाहिए।`
          : `Hi Trinova Tech Studio, I’d like to enquire about ${name}.`;
        return (
          <div className="service-item" key={i}>
            <button aria-expanded={expanded} aria-controls={`service-${i}`}
              onClick={() => setOpen(expanded ? null : i)}>
              {name}
              <span aria-hidden="true">{expanded ? "−" : "+"}</span>
            </button>
            <div id={`service-${i}`} className="service-drawer" inert={!expanded}>
              <div>
                <ServiceDetails index={i} hi={hi} description={description} />
                <a className="service-enquiry" href={`${whatsapp}?text=${encodeURIComponent(message)}`}
                  target="_blank" rel="noopener noreferrer">
                  <ContactIcon type="whatsapp" />
                  {hi ? "WhatsApp पर पूछें" : "Enquire on WhatsApp"}
                </a>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function moveProjectGlow(event) {
  if (event.pointerType === "touch") return;
  const grid = event.currentTarget;
  const bounds = grid.getBoundingClientRect();
  const hue = 220 + 195 * (event.clientX - bounds.left) / bounds.width;
  grid.style.setProperty("--glow", `hsl(${hue} 95% 56%)`);
  for (const card of grid.children) {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spot", `${event.clientX - rect.left}px ${event.clientY - rect.top}px`);
  }
}

const navigation = [
  ["top", "Home", "M3 10 12 3l9 7v11h-6v-7H9v7H3Z"],
  ["services", "Services", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"],
  ["work", "Work", "M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 13v3"],
  ["process", "Process", "M8 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 5h9a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h9M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"],
  ["contact", "Contact", "M21 11a9 9 0 0 1-13 8l-5 2 1.5-5A9 9 0 1 1 21 11ZM8 10h8M8 14h5"],
];

function Navigation({ hi, onCompact }) {
  const [current, setCurrent] = useState("top");
  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id));
    function update() {
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, maxY));
      onCompact(y > 0);
      const bottom = y >= maxY - 2;
      const section = sections.findLast(el => el.getBoundingClientRect().top <= 100);
      setCurrent(bottom ? "contact" : section?.id || "top");
    }
    update();
    window.addEventListener("scroll", update, { passive:true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onCompact]);

  return (
    <nav aria-label={hi ? "मुख्य मेन्यू" : "Main"}>
      {navigation.map(([id, label, path]) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d={path} />
          </svg>
          {hi ? hindi.nav[id] : label}
        </a>
      ))}
    </nav>
  );
}
export default function Site() {
  const [compact, setCompact] = useState(false);
  const [hi, setHi] = useState(false);
  useEffect(() => {
    try { setHi(localStorage.getItem("trinova-language") === "hi"); } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = hi ? "hi" : "en";
  }, [hi]);
  function switchLanguage() {
    setHi(!hi);
    try { localStorage.setItem("trinova-language", hi ? "en" : "hi"); } catch {}
  }
  const services = hi ? hindi.services : englishServices;
  const [active, setActive] = useState(0);
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => filter === "All" || p[1] === filter);

  return (
    <MotionConfig reducedMotion="user">
      <GlowCursor />
      <header className={compact ? "nav compact" : "nav"}>
        <a href="#top" className="logo">
          <BrandMark id="header-mark" />
          <span>Trinova <small>Tech Studio</small></span>
        </a>
        <Navigation hi={hi} onCompact={setCompact} />
        <Preferences hi={hi} onLanguage={switchLanguage} />
      </header>

      <main id="top">
        <section className="hero">
          <svg className="hero-waves" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
            {Array.from({length:22}, (_,i) => (
              <path key={i} d={`M-50 ${510+i*13} C500 ${1140-i*9} 790 ${280+i*34} 1500 ${40+i*13}`} />
            ))}
          </svg>
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">{hi ? "डिजिटल स्टूडियो / वेब सेवाएँ" : "Digital Studio / Web Services"}</div>
              <h1>{hi ? <>आपके विचारों को<br />हम देते हैं<br /><em>डिजिटल रूप।</em></> : <>We turn ideas<br />into digital<br /><em>reality.</em></>}</h1>
              <p>{hi ? "हम आपके कारोबार को बढ़ाने के लिए वेबसाइट, ऐप और AI टूल बनाते हैं।" : "We design and build websites, apps and AI tools that help your business grow."}</p>
              <div className="actions">
                <a className="btn" href="#contact">{hi ? "प्रोजेक्ट शुरू करें" : "Start a project"} <span aria-hidden="true">↗</span></a>
                <a className="btn ghost" href="#work">{hi ? "हमारा काम देखें" : "View our work"}</a>
              </div>
            </div>
            <WebsitePreview />
          </div>
        </section>

        <section id="services">
          <div className="eyebrow">01 / {hi ? hindi.nav.services : "Services"}</div>
          <h2>{hi ? <>हम क्या <span>करते हैं</span></> : <>What we <span>do</span></>}</h2>
          <MobileServices services={services} hi={hi} />
          <div className="split">
            <div>
              {services.map(([name], i) => (
                <button key={name} className="row" aria-pressed={active === i} onClick={() => setActive(i)}>
                  {active === i && <motion.span layoutId="pill" className="pill" />}
                  <span>{name}</span>
                </button>
              ))}
            </div>
            <div className="panel">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, rotateX: -35, y: 20 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                  <h3>{services[active][0]}</h3>
                  <ServiceDetails index={active} hi={hi} description={services[active][1]} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section id="work">
          <div className="eyebrow">02 / {hi ? hindi.nav.work : "Work"}</div>
          <h2>{hi ? <>चुनिंदा <span>प्रोजेक्ट</span></> : <>Featured <span>projects</span></>}</h2>
          <div className="actions">
            {["All", "Web", "SaaS", "Mobile"].map((f) => (
              <button key={f} className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>{hi ? hindi.categories[f] : f}</button>
            ))}
          </div>
          <motion.div layout className="grid" onPointerMove={moveProjectGlow}>
            <AnimatePresence mode="popLayout">
              {shown.map(([name, type, text]) => (
                <motion.article layout key={name} initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} whileHover={{ y: -6 }}>
                  <small>{hi ? hindi.categories[type] : type}</small><h3>{name}</h3><p>{hi ? hindi.projects[name] : text}</p>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <Process hi={hi} />

        <Contact hi={hi} />
      </main>
      <Footer hi={hi} pages={navigation} />
    </MotionConfig>
  );
}

