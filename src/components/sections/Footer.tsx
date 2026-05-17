import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-surface/40 py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <span>
          {profile.name} · {profile.role}
        </span>
        <span>© {new Date().getFullYear()} All rights reserved.</span>
      </div>
    </footer>
  );
}
