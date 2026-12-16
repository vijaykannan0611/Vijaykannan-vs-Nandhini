
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const photos = [
  "/photos/couple-1.jpg",
  "/photos/couple-2.jpg",
  "/photos/couple-3.jpg",
  "/photos/couple-4.jpg",
  "/photos/couple-5.jpg",

];

export default function WeddingSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % photos.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="wedding-slideshow">
      <p>✦ OUR BEAUTIFUL JOURNEY ✦</p>
      <h2>Vijaykannan ♥ Nandhini</h2>

      <div className="slide-frame">
        {photos.map((photo, index) => (
          <div
            key={photo}
            className={`slide-image ${
              active === index ? "active" : ""
            }`}
          >
            <Image
              src={photo}
              alt={`Wedding memory ${index + 1}`}
              fill
              sizes="(max-width: 768px) 95vw, 900px"
              style={{ objectFit: "cover" }}
            />
          </div>
        ))}
      </div>

      <div className="slide-controls">
        <button
          onClick={() =>
            setActive((active - 1 + photos.length) % photos.length)
          }
        >
          ❮
        </button>

        <span>{active + 1} / {photos.length}</span>

        <button
          onClick={() =>
            setActive((active + 1) % photos.length)
          }
        >
          ❯
        </button>
      </div>

      <p>Every moment becomes a beautiful memory ♥</p>
    </section>
  );
}
