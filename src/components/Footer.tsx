import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} {site.name}</p>
        {/* TODO: Instagram / YouTube / TikTok icons once Luke confirms handles */}
        <a href={site.instagram} className="font-medium hover:text-ink">
          Instagram
        </a>
      </div>
    </footer>
  );
}
