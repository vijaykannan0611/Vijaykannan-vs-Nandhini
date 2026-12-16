
"use client";

const petals = Array.from({ length: 28 }, (_, i) => i);

export default function FlowerPetals() {
  return (
    <div className="flower-rain">
      {petals.map((petal) => (
        <span
          key={petal}
          className={`petal petal-${petal % 4}`}
          style={{
            left: `${(petal * 37) % 100}%`,
            animationDelay: `${-((petal * 1.7) % 15)}s`,
            animationDuration: `${9 + (petal % 6) * 2}s`,
          }}
        />
      ))}

      <style jsx>{`
        .flower-rain {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
          z-index: 20;
        }

        .petal {
          position: absolute;
          top: -30px;
          width: 11px;
          height: 19px;
          border-radius: 80% 10% 80% 10%;
          opacity: 0;
          background: linear-gradient(
            135deg,
            #fff1df,
            #efb1c0,
            #e88b9d
          );
          box-shadow: 0 0 5px rgba(255, 190, 190, 0.3);
          animation-name: petal-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        .petal-0 {
          background: #f5c4cf;
        }

        .petal-1 {
          background: #ffe5c2;
          width: 9px;
          height: 15px;
        }

        .petal-2 {
          background: #fff1e0;
          width: 12px;
          height: 17px;
        }

        .petal-3 {
          background: #e9a4b7;
          width: 8px;
          height: 14px;
        }

        @keyframes petal-fall {
          0% {
            transform: translate3d(0, -5vh, 0) rotate(0deg);
            opacity: 0;
          }

          10% {
            opacity: 0.9;
          }

          25% {
            transform: translate3d(55px, 25vh, 0) rotate(120deg);
          }

          50% {
            transform: translate3d(-45px, 50vh, 0) rotate(240deg);
          }

          75% {
            transform: translate3d(60px, 75vh, 0) rotate(360deg);
          }

          90% {
            opacity: 0.8;
          }

          100% {
            transform: translate3d(-35px, 110vh, 0) rotate(540deg);
            opacity: 0;
          }
        }

        @media (max-width: 600px) {
          .petal {
            width: 8px;
            height: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .petal {
            animation: none;
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
