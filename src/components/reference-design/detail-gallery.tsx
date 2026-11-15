"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function DetailGallery({ images, duration, label, locale }: {
  images: { src: string; caption: string }[];
  duration: string;
  label: string;
  locale: "id" | "en";
}) {
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  useEffect(() => {
    if (images.length < 2 || hover || focus || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((previous) => (previous + 1) % images.length), 4500);
    return () => window.clearInterval(timer);
  }, [images.length, hover, focus]);

  return <figure className="hero-image hero-gallery" aria-label={locale === "id" ? "Galeri foto ekspedisi" : "Expedition photo gallery"}
    onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setFocus(true)}
    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false); }}>
    {images.map((image, current) => <Image key={`${image.src}-${current}`} src={image.src} alt={image.caption}
      className={`gallery-slide${current === index ? " is-active" : ""}`}
      fill priority={current === 0} sizes="(max-width: 900px) 100vw, 40vw" aria-hidden={current !== index} />)}
    {!images.length ? <span className="absolute bottom-6 left-6 text-white">{locale === "id" ? "Foto belum tersedia" : "Photo unavailable"}</span> : null}
    <div className="hero-sticker"><span>{duration}</span><small>{label}</small></div>
    {images.length > 1 ? <div className="gallery-dots" role="group" aria-label={locale === "id" ? "Pilihan foto" : "Photo choices"}>
      {images.map((image, current) => <button key={`${image.src}-${current}`} type="button"
        className={`gallery-dot${current === index ? " is-active" : ""}`} aria-pressed={current === index}
        aria-label={`${locale === "id" ? "Foto" : "Photo"} ${current + 1}`}
        onClick={() => setIndex(current)} />)}
    </div> : null}
  </figure>;
}
