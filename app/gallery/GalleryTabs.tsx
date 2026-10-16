import Link from "next/link";

export function GalleryTabs({ active }: { active: "photo" | "video" }) {
  const tabs = [
    { id: "photo", label: "Photo", href: "/gallery/photo" },
    { id: "video", label: "Video", href: "/gallery/video" },
  ] as const;
  return (
    <nav aria-label="Gallery sections" className="inline-flex rounded-full border border-line bg-white p-1">
      {tabs.map((t) => (
        <Link
          key={t.id}
          href={t.href}
          aria-current={active === t.id ? "page" : undefined}
          className={`rounded-full px-6 py-2.5 font-ui text-[13px] font-medium uppercase tracking-[0.16em] transition-colors ${
            active === t.id ? "bg-night text-white" : "text-night hover:bg-mist"
          }`}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
