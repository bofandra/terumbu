import { existsSync } from "node:fs";
import { desc, eq, and, sql } from "drizzle-orm";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/db/client";
import { adminAuditLogs, websiteContent } from "@/db/schema";
import { requireRole } from "@/lib/auth";
import { pages, type PageName } from "@/components/redesign/content";
import { Editor } from "./editor";
const path = "/admin/website-content";
function pageName(raw: unknown): PageName {
  const name = pages.find((page) => page === raw);
  if (!name) throw new Error("Invalid page");
  return name;
}
async function save(form: FormData) {
  "use server";
  const actor = await requireRole(["admin"], path);
  const page = pageName(form.get("page"));
  const publish = form.get("action") === "publish";
  const saved = await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${"website:" + page}))`);
    const rows = await tx
      .select()
      .from(websiteContent)
      .where(eq(websiteContent.page, page))
      .orderBy(desc(websiteContent.revision));
    if (rows[0].revision !== Number(form.get("latest"))) return null;
    const original = rows.find((r) => r.id === form.get("base"));
    const published = rows.find((r) => r.published);
    if (!original || !published) throw new Error("Invalid version");
    const content = structuredClone(original.content);
    for (const [key, pair] of Object.entries(content)) {
      for (const lang of ["id", "en"] as const) {
        const raw = form.get(lang + "." + key);
        if (typeof raw !== "string") continue;
        const value = raw.trim();
        if (value.length > 5000 || (!value && published.content[key]?.[lang])) throw new Error("Invalid field " + key);
        if (
          key.startsWith("media_") &&
          value &&
          !/^\/(?:terumbu|media|generated)\/[\w/-]+\.(?:png|jpg|jpeg|webp|avif|mp4|webm)$/i.test(value)
        )
          throw new Error("Invalid local media path");
        if (publish && key.startsWith("media_") && value.startsWith("/terumbu/") && !existsSync("public" + value))
          throw new Error("Missing media for " + key);
        pair[lang] = value;
      }
    }
    const revision = rows[0].revision + 1;
    const [row] = await tx
      .insert(websiteContent)
      .values({ page, revision, authorId: actor.id, published: publish, content })
      .returning({ id: websiteContent.id });
    await tx
      .insert(adminAuditLogs)
      .values({
        actorUserId: actor.id,
        action: publish ? "website.publish" : "website.draft",
        entityType: "website_content",
        entityId: row.id,
        metadata: { page, revision, source: original.revision },
      });
    return revision;
  });
  if (saved && publish) revalidatePath("/", "layout");
  redirect(path + "?page=" + page + (saved ? "&version=" + saved : "&conflict=1"));
}
export default async function WebsiteContent({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; version?: string; conflict?: string }>;
}) {
  await requireRole(["admin"], path);
  const query = await searchParams;
  const page = pageName(query.page ?? "Homepage");
  const versions = await db
    .select({
      revision: websiteContent.revision,
      published: websiteContent.published,
      createdAt: websiteContent.createdAt,
    })
    .from(websiteContent)
    .where(eq(websiteContent.page, page))
    .orderBy(desc(websiteContent.revision));
  const live = versions.find((v) => v.published)!;
  const [row] = await db
    .select()
    .from(websiteContent)
    .where(and(eq(websiteContent.page, page), eq(websiteContent.revision, Number(query.version) || live.revision)));
  if (!row) redirect(path);
  return (
    <section className="mx-auto max-w-6xl p-5">
      <h1 className="mb-3 text-4xl text-ocean-900">Website Content</h1>
      <nav className="flex flex-wrap gap-2">
        {pages.map((p) => (
          <Link
            className={"rounded-full px-4 py-3 font-bold " + (p === page ? "bg-ocean-900 text-white" : "bg-white")}
            key={p}
            href={path + "?page=" + p}
          >
            {p}
          </Link>
        ))}
      </nav>
      {query.conflict && (
        <p role="alert" className="p-4 text-red-700">
          Versi baru sudah tersimpan. Periksa perubahan sebelum menyimpan ulang.
        </p>
      )}
      <div className="my-5 flex flex-wrap gap-3">
        {versions.map((v) => (
          <Link
            key={v.revision}
            href={path + "?page=" + page + "&version=" + v.revision}
            className={row.revision === v.revision ? "font-bold underline" : ""}
          >
            V{v.revision} · {v.revision === live.revision ? "Aktif" : v.published ? "Arsip" : "Draf"} ·{" "}
            {v.createdAt.toLocaleDateString("id-ID")}
          </Link>
        ))}
      </div>
      <p className="mb-5">
        Pilih versi lama dan terbitkan untuk memulihkannya. Versi 2 memuat contoh dari desain. Periksa fakta dan izin
        media sebelum penerbitan. Gunakan jalur lokal untuk media.
      </p>
      <form action={save} key={row.id}>
        <input type="hidden" name="page" value={page} />
        <input type="hidden" name="latest" value={versions[0].revision} />
        <input type="hidden" name="base" value={row.id} />
        <Editor initial={row.content} />
      </form>
    </section>
  );
}
