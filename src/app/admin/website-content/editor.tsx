"use client";
import { useState } from "react";
import type { WebsiteCopy } from "@/db/schema";
export function Editor({ initial }: { initial: WebsiteCopy }) {
  const [query, set] = useState(""),
    [preview, show] = useState(false),
    [data, change] = useState(initial);
  return (
    <>
      <div className="sticky top-0 z-10 flex flex-wrap gap-3 rounded-2xl bg-white p-4 shadow-soft">
        <input
          className="min-w-0 flex-1 border px-4"
          aria-label="Cari konten"
          placeholder="Cari konten"
          value={query}
          onChange={(e) => set(e.target.value)}
        />
        <button type="button" onClick={() => show(!preview)} className="rounded-full bg-ocean-50 px-4">
          {preview ? "Edit" : "Pratinjau teks"}
        </button>
        <button name="action" value="draft" className="rounded-full bg-ocean-900 px-4">
          Simpan draf
        </button>
        <button name="action" value="publish" className="rounded-full bg-[#c9f341] px-5 font-bold">
          Terbitkan
        </button>
      </div>
      {Object.entries(data).map(([key, pair]) => (
        <fieldset
          key={key}
          hidden={![key, pair.id, pair.en].join(" ").toLowerCase().includes(query.toLowerCase())}
          className="mt-4 rounded-2xl bg-white p-4"
        >
          <legend className="rounded-lg bg-ocean-50 px-3 font-bold text-ocean-900">{key}</legend>
          <div className="grid gap-3 md:grid-cols-2">
            {(["id", "en"] as const).map((lang) => (
              <label key={lang} className="grid gap-1">
                <b>{lang.toUpperCase()}</b>
                <textarea
                  hidden={preview}
                  name={lang + "." + key}
                  maxLength={5000}
                  className="w-full border p-3"
                  value={pair[lang]}
                  onChange={(e) => change({ ...data, [key]: { ...pair, [lang]: e.target.value } })}
                />
                {preview && <p className="whitespace-pre-wrap break-words">{pair[lang]}</p>}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </>
  );
}
