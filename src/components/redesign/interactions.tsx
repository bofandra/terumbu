"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
export type Photo = { src: string; caption: string; category?: string; video?: boolean };

export function RailControls({ id, locale }: { id: string; locale: string }) {
  return (
    <div className="sctl cen" data-for={id} hidden>
      <button type="button" data-dir="-1" aria-label={locale === "id" ? "Sebelumnya" : "Previous"}>
        <ChevronLeft />
      </button>
      <button type="button" data-dir="1" aria-label={locale === "id" ? "Berikutnya" : "Next"}>
        <ChevronRight />
      </button>
    </div>
  );
}
export function Gallery({ photos, locale, similar = false }: { photos: Photo[]; locale: string; similar?: boolean }) {
  const [current, set] = useState(0);
  const active = photos[current] ?? photos[0];
  const start = useRef(0);
  const id = locale === "id";
  function shift(dir: number) {
    set((current + dir + photos.length) % photos.length);
  }
  if (!active) return null;
  return (
    <div className="gk" role="region" aria-label={id ? "Galeri" : "Gallery"}>
      <div
        className="stage"
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const delta = start.current - e.changedTouches[0].clientX;
          if (Math.abs(delta) > 45) shift(Math.sign(delta));
        }}
      >
        {active.video ? (
          <video controls className="fg" src={active.src} />
        ) : (
          <>
            <img className="bg" src={active.src} alt="" />
            <button className="fgbtn" data-zoom={current} aria-label={id ? "Perbesar foto" : "Enlarge photo"}>
              <img src={active.src} alt={active.caption} className="fg" />
            </button>
          </>
        )}
        {photos.length > 1 && (
          <>
            <button className="lbn snav sp" onClick={() => shift(-1)} aria-label={id ? "Sebelumnya" : "Previous"}>
              <ChevronLeft />
            </button>
            <button className="lbn snav sn" onClick={() => shift(1)} aria-label={id ? "Berikutnya" : "Next"}>
              <ChevronRight />
            </button>
          </>
        )}
        <div className="scap">
          <p>{active.caption}</p>
          <span className="cnt" aria-live="polite">
            {current + 1} / {photos.length}
          </span>
        </div>
      </div>
      <div className="gkrow">
        <div className="thumbs">
          {photos.map((p, i) => (
            <button key={i} className="th" aria-current={i === current} onClick={() => set(i)}>
              {p.video ? (
                <video src={p.src} aria-label={p.caption} />
              ) : (
                <img loading="lazy" src={p.src} alt={p.caption} />
              )}
            </button>
          ))}
        </div>
        {similar && (
          <a className="btn" href={"?kategori=" + encodeURIComponent(active.category ?? "") + "#expeditions"}>
            {id ? "Cari ekspedisi serupa" : "Find similar expeditions"} ↗
          </a>
        )}
      </div>
    </div>
  );
}
export function Interactions({ locale }: { locale: string }) {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, set] = useState<{ items: Photo[]; index: number }>({ items: [], index: 0 });
  const shift = (dir: number) => set((v) => ({ ...v, index: (v.index + dir + v.items.length) % v.items.length }));
  const photo = view.items[view.index];
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".ocean");
    if (!root) return;
    const abort = new AbortController(),
      options = { signal: abort.signal };
    const sticky = root.querySelector("#sticky,#kbar"),
      trigger = root.querySelector("#search,#book,#donate,#expeditions"),
      footer = root.querySelector(".cta-band");
    function position() {
      if (trigger && sticky)
        sticky.classList.toggle(
          "show",
          trigger.getBoundingClientRect().bottom < 75 && (!footer || footer.getBoundingClientRect().top > innerHeight),
        );
      const tabs = root?.querySelectorAll<HTMLAnchorElement>(".subnav a");
      if (tabs?.length) {
        const active =
          Array.from(tabs)
            .filter((a) => (document.getElementById(a.hash.slice(1))?.getBoundingClientRect().top ?? Infinity) < 170)
            .pop() ?? tabs[0];
        tabs.forEach((a) => a.setAttribute("aria-current", String(a === active)));
      }
    }
    window.addEventListener("scroll", position, { ...options, passive: true });
    position();
    const ro = new ResizeObserver(() => position());
    ro.observe(root);
    const rails: ResizeObserver[] = [];
    root.querySelectorAll<HTMLElement>(".sctl[data-for]").forEach((control) => {
      const rail = document.getElementById(control.dataset.for!);
      if (!rail) return;
      const update = () => {
        control.hidden = rail.scrollWidth <= rail.clientWidth + 2;
      };
      const observer = new ResizeObserver(update);
      observer.observe(rail);
      rails.push(observer);
      update();
    });
    const search = root.querySelector<HTMLFormElement>("#search");
    search?.addEventListener(
      "input",
      () => {
        const start = search.querySelector<HTMLInputElement>("#dep")!,
          end = search.querySelector<HTMLInputElement>("#ret")!;
        end.setCustomValidity(
          start.value && end.value && end.value <= start.value
            ? locale === "id"
              ? "Pilih tanggal setelah keberangkatan"
              : "Choose a later return date"
            : "",
        );
        if (!end.validity.valid) search.classList.remove("compact");
      },
      options,
    );
    root.addEventListener(
      "click",
      (e) => {
        const b = (e.target as Element).closest("button");
        if (!b) return;
        if (b.id === "more" && search) b.setAttribute("aria-expanded", String(!search.classList.toggle("compact")));
        if (b.matches(".faqmore")) b.closest(".faqg")?.classList.add("all");
        if (b.dataset.dir) {
          const rail = document.getElementById(b.closest<HTMLElement>("[data-for]")?.dataset.for ?? "");
          if (rail) {
            const width = rail.children[0]?.getBoundingClientRect().width ?? 0;
            rail.scrollBy({
              left: Number(b.dataset.dir) * (width + (parseFloat(getComputedStyle(rail).columnGap) || 0)),
              behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            });
          }
        }
        if (b.dataset.group || b.dataset.zoom !== undefined) {
          const buttons = b.dataset.group
            ? root.querySelectorAll('[data-group="' + CSS.escape(b.dataset.group) + '"]:not([hidden])')
            : b.closest(".gk")!.querySelectorAll(".th");
          const items = Array.from(buttons).map((el) => {
            const img = el.querySelector("img,video") as HTMLImageElement | HTMLVideoElement;
            return {
              src: img.src,
              video: img instanceof HTMLVideoElement,
              caption: img.getAttribute("alt") ?? img.getAttribute("aria-label") ?? "",
            };
          });
          if (items.length) {
            set({
              items,
              index: b.dataset.zoom !== undefined ? Number(b.dataset.zoom) : Array.from(buttons).indexOf(b),
            });
            dialog.current?.showModal();
          }
        }
      },
      options,
    );
    return () => {
      abort.abort();
      ro.disconnect();
      rails.forEach((r) => r.disconnect());
    };
  }, [path, locale]);
  const id = locale === "id";
  return (
    <dialog
      ref={dialog}
      className="ocean-viewer"
      onClose={() => set({ items: [], index: 0 })}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") shift(1);
        if (e.key === "ArrowLeft") shift(-1);
      }}
    >
      <button aria-label={id ? "Tutup" : "Close"} onClick={() => dialog.current?.close()}>
        <X />
      </button>
      {photo && (
        <>
          {photo.video ? <video controls src={photo.src} /> : <img src={photo.src} alt={photo.caption} />}
          <div>
            <button aria-label={id ? "Sebelumnya" : "Previous"} onClick={() => shift(-1)}>
              <ChevronLeft />
            </button>
            <p>
              {photo.caption} · {view.index + 1}/{view.items.length}
            </p>
            <button aria-label={id ? "Berikutnya" : "Next"} onClick={() => shift(1)}>
              <ChevronRight />
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
