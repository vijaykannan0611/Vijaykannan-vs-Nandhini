
"use client";

import { useEffect, useState } from "react";
import TempleScene from "../components/TempleScene";
export default function Home() {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const target = new Date(
      "2027-02-18T07:35:00+05:30"
    ).getTime();

    const update = () => {
      const difference = Math.max(0, target - Date.now());

      setCountdown({
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 60000) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    update();
    const timer = setInterval(update, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="wedding-page">
      <div className="stars" />
      <div className="lantern lantern-one">🏮</div>
      <div className="lantern lantern-two">🏮</div>
      <div className="lantern lantern-three">🏮</div>

      <div className="hero-content">
        <p className="eyebrow">✦ WITH THE BLESSINGS OF THE ALMIGHTY ✦</p>

        <p className="tamil-title">திருமண அழைப்பிதழ்</p>

<TempleScene />


      {/*  { <div className="temple-art">
          <div className="temple-top">✦</div>
          <div className="temple-tier tier-one">◆ ◆ ◆ ◆ ◆</div>
          <div className="temple-tier tier-two">◆ ◆ ◆ ◆</div>
          <div className="temple-tier tier-three">◆ ◆ ◆</div>
          <div className="temple-tier tier-four">◆ ◆</div>
          <div className="temple-door">ॐ</div>
        </div>} */}

        <p className="invitation-text">Together with our families</p>

        <h1>
          Vijaykannan
          <span className="heart"> ♥ </span>
          Nandhini
        </h1>

        <div className="gold-divider">❧ ❀ ❧</div>

        <p className="wedding-date">18 · 02 · 2027</p>
        <p className="wedding-time">THURSDAY · 7:35 AM – 9:00 AM</p>

        <div className="countdown">
          {[
            ["Days", countdown.days],
            ["Hours", countdown.hours],
            ["Minutes", countdown.minutes],
            ["Seconds", countdown.seconds],
          ].map(([label, value]) => (
            <div className="count-box" key={label}>
              <strong>{String(value).padStart(2, "0")}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <button
          className="enter-button"
          onClick={() => setEntered(!entered)}
        >
          {entered ? "♥ Welcome to our celebration ♥" : "ENTER OUR WEDDING INVITATION"}
        </button>

        {entered && (
          <div className="welcome-message">
            <h2>With love, Vijaykannan & Nandhini</h2>
            <p>
              We warmly invite you to celebrate our special day
              and bless our new beginning.
            </p>
            <p>17 February – Engagement · 6 PM onwards</p>
            <p>18 February – Wedding · 7:35 AM</p>
            <p>
              Puttuthoppu Chokkanathar Koil Mandapam,
              Aarapalayam, Madurai.
            </p>
          </div>
        )}
      </div>

      <footer>MADE WITH LOVE · VIJAYKANNAN ♥ NANDHINI</footer>
    </main>
  );
}
