import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-10 pb-8 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/30 px-4 pt-8 text-sm sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} {site.name}</p>
        {/* TODO: Instagram / YouTube / TikTok icons once Luke confirms handles */}
        <a href={site.instagram} className="font-medium opacity-90 hover:opacity-100">
          Instagram
        </a>
      </div>
    </footer>
  );
}
