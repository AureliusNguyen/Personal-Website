import { profile } from "@/lib/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-border bg-secondary-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <p className="text-center text-xs text-foreground-muted">
          Built with Love <span aria-label="love">&#10084;&#65039;</span> (c){" "}
          {new Date().getFullYear()} {profile.name}.
        </p>
      </div>
    </footer>
  );
}
