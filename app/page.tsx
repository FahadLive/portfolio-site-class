"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./page.module.css";

// Cozy quote choices for the tea cup
const COZY_QUOTES = [
  "Take a deep breath and sip some warm spiced chai ☕",
  "Warm greetings from Kerala, the land of coconuts and monsoons 🌴",
  "May your code compile on the first try today! ✨",
  "Find a cozy corner, wrap yourself in a blanket, and write some poetry 🍂",
  "The color red makes everything feel a little warmer, doesn't it? ❤️",
  "A gentle reminder to stand up, stretch, and look at something green 🌿",
];

// Guestbook type
interface GuestbookEntry {
  name: string;
  message: string;
  timestamp: string;
}

export default function Home() {
  // Theme state (Dark/Cozy Night mode toggled by Nilavilakku lamp)
  const [isNightMode, setIsNightMode] = useState(false);
  
  // Tea cup states
  const [steamActive, setSteamActive] = useState(false);
  const [teaQuote, setTeaQuote] = useState("");
  const [quoteVisible, setQuoteVisible] = useState(false);

  // Houseboat state (Sailing progress percentage)
  const [boatPosition, setBoatPosition] = useState(0);

  // Shelf active tooltip state
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  // Floating hearts particle state
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; rot: string }[]>([]);

  // Guestbook states
  const [guestName, setGuestName] = useState("");
  const [guestMessage, setGuestMessage] = useState("");
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [envelopeSending, setEnvelopeSending] = useState(false);

  // Initial guestbook entries on load
  useEffect(() => {
    const saved = localStorage.getItem("fahad_cozy_guestbook");
    if (saved) {
      setEntries(JSON.parse(saved));
    } else {
      const defaultEntries = [
        {
          name: "Ammu",
          message: "Welcome to Fahad's cozy corner! This feels so warm and welcoming. ☕",
          timestamp: new Date(Date.now() - 86400000).toLocaleString(),
        },
        {
          name: "Appu",
          message: "The little house boat is so cute! Clicking it makes it sail! ⛵",
          timestamp: new Date(Date.now() - 36000000).toLocaleString(),
        }
      ];
      setEntries(defaultEntries);
      localStorage.setItem("fahad_cozy_guestbook", JSON.stringify(defaultEntries));
    }
  }, []);

  // Update theme class on body
  useEffect(() => {
    if (isNightMode) {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
    }
  }, [isNightMode]);

  // Click handler to spawn floating hearts
  const handlePageClick = (e: React.MouseEvent) => {
    // Avoid spawning if clicking interactive buttons/inputs
    const target = e.target as HTMLElement;
    if (
      target.tagName === "BUTTON" ||
      target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.closest(`.${styles.shelfItem}`) ||
      target.closest(`.${styles.teaCupContainer}`) ||
      target.closest(`.${styles.houseboatContainer}`) ||
      target.closest(`.${styles.lampContainer}`)
    ) {
      return;
    }

    const newHeart = {
      id: Date.now() + Math.random(),
      x: e.clientX,
      y: e.clientY,
      rot: `${Math.random() * 60 - 30}deg`,
    };

    setHearts((prev) => [...prev, newHeart]);

    // Clean up heart after animation completes
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 1000);
  };

  // Teacup click handler
  const handleTeaClick = () => {
    // Set random quote
    const randomQuote = COZY_QUOTES[Math.floor(Math.random() * COZY_QUOTES.length)];
    setTeaQuote(randomQuote);
    setQuoteVisible(true);
    setSteamActive(true);

    // Fade out quote bubble and stop steam after some time
    setTimeout(() => {
      setQuoteVisible(false);
    }, 4000);

    setTimeout(() => {
      setSteamActive(false);
    }, 5000);
  };

  // Houseboat sail handler
  const handleBoatClick = () => {
    // Sail forward, wrap around if reaches max
    setBoatPosition((prev) => (prev >= 80 ? 0 : prev + 20));
  };

  // Lamp click handler
  const handleLampClick = () => {
    setIsNightMode((prev) => !prev);
  };

  // Submit guestbook message
  const handleGuestbookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestMessage.trim()) return;

    setEnvelopeSending(true);

    setTimeout(() => {
      const newEntry: GuestbookEntry = {
        name: guestName,
        message: guestMessage,
        timestamp: new Date().toLocaleString(),
      };

      const updated = [newEntry, ...entries];
      setEntries(updated);
      localStorage.setItem("fahad_cozy_guestbook", JSON.stringify(updated));

      // Reset form & state
      setGuestName("");
      setGuestMessage("");
      setEnvelopeSending(false);
    }, 1200); // matches envelope animation duration
  };

  return (
    <div className={styles.container} onClick={handlePageClick}>
      {/* Decorative Grid Background */}
      <div className={styles.bgTexture} />

      {/* Floating Hearts Particles */}
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className={styles.heartParticle}
          style={{
            left: `${heart.x}px`,
            top: `${heart.y}px`,
            // @ts-ignore
            "--rot": heart.rot,
          }}
        >
          ❤️
        </span>
      ))}

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo} id="logo">
          🍵 fahad.cozy
        </div>
        <button
          className={styles.lampToggle}
          onClick={handleLampClick}
          title={isNightMode ? "Light up the room" : "Cozy evening lighting"}
          id="lamp-toggle"
        >
          {/* Nilavilakku small toggle indicator */}
          <span style={{ fontSize: "1.6rem" }}>{isNightMode ? "☀️" : "🕯️"}</span>
        </button>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.badge} id="badge-location">
          <span>📍</span> Kerala, India
        </div>
        <h1 className={styles.title} id="main-title">
          Mohammed Fahad
        </h1>
        <p className={styles.subtitle} id="main-subtitle">
          Hello! I am Fahad. I create simple, whimsical corners on the web. 
          I love the warmth of the color <strong>red</strong>, the sound of rain on 
          coconut leaves, and coding with a warm cup of tea by my side.
        </p>

        {/* Decorative Wave Divider */}
        <div className={styles.divider}>
          <svg className={styles.waveLine} viewBox="0 0 120 12">
            <path d="M0,6 Q15,0 30,6 T60,6 T90,6 T120,6" />
          </svg>
          <span style={{ fontSize: "1.2rem" }}>🍂</span>
          <svg className={styles.waveLine} viewBox="0 0 120 12">
            <path d="M0,6 Q15,0 30,6 T60,6 T90,6 T120,6" />
          </svg>
        </div>
      </section>

      {/* Whimsical Interactive Showcases */}
      <section className={styles.interactiveShowcase} id="interactive-toys">
        {/* Tea Cup Toy */}
        <div 
          className={styles.card} 
          onClick={handleTeaClick}
          style={{ cursor: "pointer" }}
        >
          {quoteVisible && (
            <div className={styles.bubbleMessage}>
              {teaQuote}
            </div>
          )}
          <div className={styles.teaCupContainer}>
            {/* Custom Steam SVGs */}
            <svg
              style={{ position: "absolute", top: "10px", width: "40px", height: "40px" }}
              viewBox="0 0 40 40"
            >
              <path
                className={`${styles.steamPath} ${steamActive ? styles.steamActive : ""}`}
                d="M 10 35 Q 5 25 15 15 T 10 5"
                style={{ animationDelay: "0s" }}
              />
              <path
                className={`${styles.steamPath} ${steamActive ? styles.steamActive : ""}`}
                d="M 20 35 Q 25 25 15 15 T 20 5"
                style={{ animationDelay: "0.4s" }}
              />
              <path
                className={`${styles.steamPath} ${steamActive ? styles.steamActive : ""}`}
                d="M 30 35 Q 25 25 35 15 T 30 5"
                style={{ animationDelay: "0.8s" }}
              />
            </svg>
            
            {/* Cute Red Cup SVG */}
            <svg className={styles.teaCupSvg} viewBox="0 0 100 80">
              {/* Handle */}
              <path
                d="M75,25 C90,25 90,55 75,55"
                fill="none"
                stroke="var(--cozy-red)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              {/* Cup Body */}
              <path
                d="M20,20 L80,20 C80,55 70,70 50,70 C30,70 20,55 20,20 Z"
                fill="var(--cozy-red)"
              />
              {/* Saucer */}
              <path
                d="M10,73 L90,73 C90,78 80,78 50,78 C20,78 10,78 10,73 Z"
                fill="var(--cozy-red-hover)"
              />
              {/* Kawaii Face */}
              <circle cx="40" cy="40" r="3" fill="#FFF" />
              <circle cx="60" cy="40" r="3" fill="#FFF" />
              <path
                d="M47,46 Q50,49 53,46"
                fill="none"
                stroke="#FFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <ellipse cx="34" cy="44" rx="3" ry="1.5" fill="var(--cozy-red-hover)" opacity="0.6" />
              <ellipse cx="66" cy="44" rx="3" ry="1.5" fill="var(--cozy-red-hover)" opacity="0.6" />
            </svg>
          </div>
          <h3 className={styles.cardTitle}>Cozy Spiced Chai</h3>
          <p className={styles.cardDescription}>
            Click the red cup to brew a fresh thought. Feel the warm spice of life!
          </p>
        </div>

        {/* Kerala Houseboat Toy */}
        <div 
          className={styles.card} 
          onClick={handleBoatClick}
          style={{ cursor: "pointer" }}
        >
          <div className={styles.houseboatContainer}>
            <div
              className={styles.boatWrapper}
              style={{ transform: `translateX(${boatPosition}px)` }}
            >
              {/* Cute SVG Houseboat */}
              <svg className={styles.houseboatSvg} viewBox="0 0 140 80">
                {/* Hull */}
                <path d="M10,50 L130,50 C125,70 105,75 70,75 C35,75 15,70 10,50 Z" fill="#4E3629" />
                <path d="M10,50 C20,58 120,58 130,50 Z" fill="#6B4C3E" />
                {/* Bamboo Thatched Roof */}
                <path d="M25,50 C25,20 115,20 115,50 Z" fill="#C89D7C" />
                <path d="M35,50 C35,28 105,28 105,50 Z" fill="#DDBE9B" />
                {/* Wooden arched door slots */}
                <rect x="48" y="38" width="12" height="12" rx="3" fill="#2C1A11" />
                <rect x="68" y="38" width="12" height="12" rx="3" fill="#2C1A11" />
                <rect x="88" y="38" width="12" height="12" rx="3" fill="#2C1A11" />
                {/* Small red flag */}
                <path d="M115,35 L125,30 L115,25 Z" fill="var(--cozy-red)" />
                <line x1="115" y1="50" x2="115" y2="25" stroke="#4E3629" strokeWidth="2" />
                {/* Tiny warm lantern glow */}
                <circle cx="40" cy="45" r="4" fill="var(--cozy-amber)" filter="drop-shadow(0 0 4px var(--cozy-amber))" />
              </svg>
            </div>
            
            {/* Water Waves */}
            <svg className={styles.waterWaves} viewBox="0 0 100 20" preserveAspectRatio="none">
              <path className={styles.wave1} d="M0,10 Q25,5 50,10 T100,10 L100,20 L0,20 Z" />
              <path className={styles.wave2} d="M0,13 Q25,18 50,13 T100,13 L100,20 L0,20 Z" />
            </svg>
          </div>
          <h3 className={styles.cardTitle}>Kerala Kettuvallam</h3>
          <p className={styles.cardDescription}>
            Our houseboat bobbing on the backwaters. Click it to make it sail forward!
          </p>
        </div>

        {/* Nilavilakku Brass Lamp Toy */}
        <div 
          className={styles.card} 
          onClick={handleLampClick}
          style={{ cursor: "pointer" }}
        >
          <div className={styles.lampContainer}>
            <svg className={styles.lampSvg} viewBox="0 0 80 120">
              {/* Stand Base */}
              <path d="M25,110 L55,110 L50,100 L30,100 Z" fill="#D4AF37" />
              {/* Pillar */}
              <rect x="36" y="50" width="8" height="50" fill="#E6C655" />
              <circle cx="40" cy="65" r="7" fill="#D4AF37" />
              <circle cx="40" cy="85" r="7" fill="#D4AF37" />
              {/* Oil Dish */}
              <path d="M15,45 L65,45 C65,55 15,55 15,45 Z" fill="#D4AF37" />
              {/* Center peak */}
              <path d="M35,45 L45,45 L40,32 Z" fill="#E6C655" />
              
              {/* Flame (toggles glow depending on mode) */}
              <path
                className={`${styles.flame} ${!isNightMode ? styles.flameGlow : ""}`}
                d="M37,32 C37,24 40,16 40,16 C40,16 43,24 43,32 C43,35 40,37 40,37 C40,37 37,35 37,32 Z"
                fill={isNightMode ? "#8A7D70" : "var(--cozy-amber)"}
                opacity={isNightMode ? 0.4 : 1}
              />
            </svg>
          </div>
          <h3 className={styles.cardTitle}>Kerala Nilavilakku</h3>
          <p className={styles.cardDescription}>
            {isNightMode 
              ? "The lamp is unlit. Click it to light the flame and bring back the afternoon warmth."
              : "The traditional lamp glows warm. Click it to switch to cozy, night-time lighting."
            }
          </p>
        </div>
      </section>

      {/* Kerala highlight section */}
      <section className={styles.keralaHighlight} id="about-kerala">
        <div className={styles.keralaContent}>
          <div className={styles.keralaBadge}>🌺 God's Own Country</div>
          <h2 className={styles.keralaTitle}>Lush Greenery, Red Clay & Cozy Rain</h2>
          <p className={styles.keralaDescription}>
            Growing up in Kerala teaches you to love nature, slow afternoons, and the rich color palettes of life. 
            From the crimson soil of our backyards to the red tiles of traditional houses, warm colors have 
            always defined my sense of home and coziness. 
          </p>
          <p className={styles.keralaDescription}>
            I bring this cozy, intentional pace to my code. I love designing warm digital spaces where 
            people can feel comfortable, safe, and maybe a little whimsical.
          </p>
        </div>
        <div className={styles.keralaArt}>
          <div className={styles.keralaArtInner}>
            <Image
              src="/kerala_illustration.png"
              alt="Cozy Kerala Backwaters sketch"
              width={350}
              height={350}
              style={{ objectFit: "cover", borderRadius: "16px" }}
              priority
            />
          </div>
        </div>
      </section>

      {/* Cozy Shelf section */}
      <section className={styles.cozyShelfSection} id="cozy-shelf">
        <h2 style={{ marginBottom: "2rem", textAlign: "center" }}>Fahad's Red Closet Shelf 🧶</h2>
        <div className={styles.shelfContainer}>
          <div className={styles.shelfRow}>
            {/* Shelf Item 1: Umbrella */}
            <div 
              className={styles.shelfItem}
              onMouseEnter={() => setActiveTooltip("umbrella")}
              onMouseLeave={() => setActiveTooltip(null)}
              onClick={() => setActiveTooltip(activeTooltip === "umbrella" ? null : "umbrella")}
            >
              <span className={styles.shelfIcon}>🌂</span>
              <span className={styles.shelfLabel}>Umbrella</span>
              {activeTooltip === "umbrella" && (
                <div className={styles.shelfTooltip}>
                  Essential for Kerala's sudden, romantic monsoons! Always carry a red one. 🌧️
                </div>
              )}
            </div>

            {/* Shelf Item 2: Chilli */}
            <div 
              className={styles.shelfItem}
              onMouseEnter={() => setActiveTooltip("chilli")}
              onMouseLeave={() => setActiveTooltip(null)}
              onClick={() => setActiveTooltip(activeTooltip === "chilli" ? null : "chilli")}
            >
              <span className={styles.shelfIcon}>🌶️</span>
              <span className={styles.shelfLabel}>Spices</span>
              {activeTooltip === "chilli" && (
                <div className={styles.shelfTooltip}>
                  Loves traditional Kerala curries with a spicy red kick! Cooking is like coding. 🍲
                </div>
              )}
            </div>

            {/* Shelf Item 3: Yarn */}
            <div 
              className={styles.shelfItem}
              onMouseEnter={() => setActiveTooltip("yarn")}
              onMouseLeave={() => setActiveTooltip(null)}
              onClick={() => setActiveTooltip(activeTooltip === "yarn" ? null : "yarn")}
            >
              <span className={styles.shelfIcon}>🧶</span>
              <span className={styles.shelfLabel}>Yarn</span>
              {activeTooltip === "yarn" && (
                <div className={styles.shelfTooltip}>
                  Representing how we weave code and creative designs together. Cozy and soft! 🧶
                </div>
              )}
            </div>

            {/* Shelf Item 4: Mug */}
            <div 
              className={styles.shelfItem}
              onMouseEnter={() => setActiveTooltip("mug")}
              onMouseLeave={() => setActiveTooltip(null)}
              onClick={() => setActiveTooltip(activeTooltip === "mug" ? null : "mug")}
            >
              <span className={styles.shelfIcon}>☕</span>
              <span className={styles.shelfLabel}>Red Mug</span>
              {activeTooltip === "mug" && (
                <div className={styles.shelfTooltip}>
                  My trusty crimson mug that holds infinite cups of black coffee or spiced tea. ☕
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Guestbook section */}
      <section className={styles.guestbookSection} id="guestbook">
        <div className={styles.guestbookCard}>
          <h2 style={{ textAlign: "center", color: "var(--cozy-red)" }}>Write in my Cozy Guestbook 📬</h2>
          
          <form className={styles.guestbookForm} onSubmit={handleGuestbookSubmit}>
            <div className={styles.inputGroup}>
              <label htmlFor="name-input">Your name</label>
              <input
                id="name-input"
                className={styles.inputField}
                type="text"
                placeholder="Friendly visitor..."
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="msg-input">Leave a cozy note</label>
              <textarea
                id="msg-input"
                className={styles.textareaField}
                placeholder="Say hello, share a warm recipe, or suggest a book..."
                value={guestMessage}
                onChange={(e) => setGuestMessage(e.target.value)}
                required
              />
            </div>

            <button 
              type="submit" 
              className={styles.submitBtn}
              disabled={envelopeSending}
              id="submit-message"
            >
              Send Letter 💌
            </button>
          </form>

          {/* Letter Flying Animation Node */}
          <div className={`${styles.messageEnvelope} ${envelopeSending ? styles.sendAnimation : ""}`}>
            ✉️
          </div>

          <hr style={{ border: "none", borderTop: "1px dashed var(--border-color)", margin: "1rem 0" }} />

          <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Letters received:</h3>
          <div className={styles.messagesList} id="messages-list">
            {entries.length === 0 ? (
              <p style={{ fontStyle: "italic", opacity: 0.6, fontSize: "0.9rem" }}>No letters yet. Be the first!</p>
            ) : (
              entries.map((entry, index) => (
                <div key={index} className={styles.msgCard}>
                  <div className={styles.msgHeader}>
                    <span className={styles.msgName}>{entry.name}</span>
                    <span className={styles.msgTime}>{entry.timestamp}</span>
                  </div>
                  <p className={styles.msgText}>{entry.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer} id="footer">
        <p>
          Made with <span className={styles.footerHeart}>❤️</span> (and cozy red paints) by Mohammed Fahad.
        </p>
        <p style={{ marginTop: "0.5rem", fontSize: "0.8rem", opacity: 0.6 }}>
          © {new Date().getFullYear()} — Hello from Kerala!
        </p>
      </footer>
    </div>
  );
}

