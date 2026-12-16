
"use client";

import { useState } from "react";

export default function TempleDoorIntro() {
  const [opening, setOpening] = useState(false);
  const [finished, setFinished] = useState(false);

  
const openTemple = () => {
  if (opening) return;

  const bell = new Audio("/temple-bell.mp3");
  bell.volume = 0.65;
  bell.play().catch(() => {
    console.log("Bell audio could not play");
  });

  setOpening(true);

  setTimeout(() => {
    setFinished(true);
  }, 2400);
};


  if (finished) return null;

  return (
    <div className={`temple-intro ${opening ? "opening" : ""}`}>

      {/* Golden background */}
      <div className="temple-glow" />
      <div className="golden-burst" />

      {/* Top heading */}
      <div className="door-heading">
        <p>✦ WITH THE BLESSINGS OF THE ALMIGHTY ✦</p>
        <h1>திருமண அழைப்பிதழ்</h1>
        <span>🙏</span>
      </div>

      {/* Left temple door */}
      <div className="temple-door left-door">
        <div className="door-frame">
          <div className="door-panel">
            <div className="door-ornament">❀</div>
            <div className="door-design">
              <span>✥</span>
              <span>✿</span>
              <span>✥</span>
            </div>
            <div className="door-center-design">ॐ</div>
            <div className="door-handle">●</div>
          </div>
        </div>
      </div>

      {/* Right temple door */}
      <div className="temple-door right-door">
        <div className="door-frame">
          <div className="door-panel">
            <div className="door-ornament">❀</div>
            <div className="door-design">
              <span>✥</span>
              <span>✿</span>
              <span>✥</span>
            </div>
            <div className="door-center-design">ॐ</div>
            <div className="door-handle">●</div>
          </div>
        </div>
      </div>

      {/* Invitation button */}
      <div className="door-content">
        <p>Vijaykannan ❤️ Nandhini</p>
        <h2>Our Wedding Invitation</h2>

        <button onClick={openTemple}>
          {opening
            ? "WELCOME TO OUR WEDDING..."
            : "✦ ENTER OUR WEDDING INVITATION ✦"}
        </button>

        <span>18 FEBRUARY 2027</span>
      </div>

      <style jsx>{`

.golden-burst {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(
    ellipse at center,
    rgba(255, 220, 130, 0.95) 0%,
    rgba(255, 175, 65, 0.4) 25%,
    transparent 70%
  );
}

.opening .golden-burst {
  animation: golden-reveal 2.4s ease-out forwards;
}

@keyframes golden-reveal {
  0% {
    opacity: 0;
    transform: scale(0.2);
  }
  45% {
    opacity: 1;
    transform: scale(1.5);
  }
  100% {
    opacity: 0;
    transform: scale(2.5);
  }
}

        .temple-intro {
          position: fixed;
          inset: 0;
          z-index: 9999;
          overflow: hidden;
          background:
            radial-gradient(
              ellipse at center,
              #63351b 0%,
              #30180f 65%,
              #170b07 100%
            );
          color: #f5d895;
          font-family: Georgia, serif;
        }

        .temple-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at center,
            rgba(255, 195, 83, 0.28),
            transparent 65%
          );
        }

        .door-heading {
          position: absolute;
          top: 7%;
          width: 100%;
          text-align: center;
          z-index: 5;
        }

        .door-heading p {
          font-size: 10px;
          letter-spacing: 4px;
        }

        .door-heading h1 {
          font-size: clamp(22px, 4vw, 36px);
          margin: 24px 0 8px;
        }

        .door-heading span {
          font-size: 28px;
        }

        .temple-door {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 50%;
          z-index: 2;
          transition: transform 2.2s cubic-bezier(.7, 0, .2, 1);
          background: linear-gradient(
            90deg,
            #633816,
            #9a622c,
            #5c3017
          );
          padding: 15px;
        }

        .left-door {
          left: 0;
          border-right: 5px solid #e7bd6b;
          transform-origin: left center;
        }

        .right-door {
          right: 0;
          border-left: 5px solid #e7bd6b;
          transform-origin: right center;
        }

        .door-frame {
          height: 100%;
          border: 7px double #e9c77c;
          padding: 15px;
          background: linear-gradient(
            135deg,
            #70401e,
            #bd8440,
            #593017
          );
        }

        .door-panel {
          height: 100%;
          border: 3px solid #f1d38b;
          box-shadow: inset 0 0 25px #2c1307;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-evenly;
          background:
            repeating-linear-gradient(
              90deg,
              rgba(255, 220, 140, 0.09) 0px,
              transparent 8px,
              rgba(0, 0, 0, 0.12) 15px
            ),
            linear-gradient(90deg, #673719, #9d612d, #673719);
        }

        .door-ornament {
          font-size: clamp(35px, 6vw, 70px);
          color: #ffe1a0;
          text-shadow: 0 0 15px #ffc65c;
        }

        .door-design {
          width: 75%;
          height: 40%;
          border: 4px double #f0ce81;
          display: flex;
          justify-content: space-evenly;
          align-items: center;
          font-size: clamp(25px, 5vw, 55px);
          color: #f6d78e;
        }

        .door-center-design {
          width: 60%;
          border: 3px solid #e9c77c;
          text-align: center;
          font-size: clamp(30px, 5vw, 60px);
          padding: 15px;
          color: #ffe2a0;
        }

        .door-handle {
          color: #fbd987;
          font-size: 30px;
          text-shadow: 0 0 10px gold;
        }

        .door-content {
          position: absolute;
          z-index: 4;
          width: 100%;
          top: 52%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          opacity: 1;
          transition: opacity 0.6s ease;
          padding: 15px;
        }

        .door-content p {
          font-size: clamp(19px, 4vw, 34px);
          color: #fff0c2;
        }

        .door-content h2 {
          font-size: clamp(15px, 3vw, 25px);
          letter-spacing: 2px;
        }

        .door-content button {
          margin: 25px 0;
          padding: 17px 28px;
          border: 2px solid #ffe2a0;
          border-radius: 40px;
          background: linear-gradient(135deg, #f6d18a, #b8782f);
          color: #36180b;
          font-weight: bold;
          font-size: 13px;
          letter-spacing: 1px;
          cursor: pointer;
          box-shadow: 0 0 25px rgba(255, 193, 84, 0.4);
        }

        .door-content button:hover {
          transform: scale(1.05);
        }

        .door-content span {
          font-size: 11px;
          letter-spacing: 4px;
        }

        .opening .left-door {
          transform: translateX(-105%) rotateY(-8deg);
        }

        .opening .right-door {
          transform: translateX(105%) rotateY(8deg);
        }

        .opening .door-content {
          opacity: 0;
          transition-delay: 0.3s;
        }

        @media (max-width: 600px) {
          .temple-door {
            padding: 7px;
          }

          .door-frame {
            padding: 7px;
          }

          .door-panel {
            border-width: 2px;
          }

          .door-heading p {
            letter-spacing: 2px;
            font-size: 8px;
          }

          .door-content button {
            padding: 14px 18px;
            font-size: 11px;
          }
        }
      `}</style>
    </div>
  );
}
