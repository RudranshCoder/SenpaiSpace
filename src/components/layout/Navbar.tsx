import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useLibrary } from "@/contexts/LibraryContext";
import { motion } from "framer-motion";
import { Bookmark, LogOut, Menu, Search, User, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Browse", href: "/browse" },
  { label: "Anime", href: "/anime" },
  { label: "Manga", href: "/manga" },
  { label: "Manhwa", href: "/manhwa" },
  { label: "Manhua", href: "/manhua" },
  { label: "Novels", href: "/novels" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchRef = useRef<HTMLInputElement>(null);
  const { user, signOut } = useAuth();
  const { entries } = useLibrary();

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/browse");
    setMobileOpen(false);
  };

  const isActive = (href: string) =>
    location.pathname === href ||
    (href !== "/" && location.pathname.startsWith(href));

  const userDisplayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.user_metadata?.email ||
    "User";
  const userAvatar =
    user?.user_metadata?.avatar_url || user?.user_metadata?.picture || null;
  const userInitials = userDisplayName
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const handleSignOut = async () => {
    await signOut();
    setProfileMenuOpen(false);
    navigate("/");
  };

  useEffect(() => {
    setMobileOpen(false);
    setProfileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProfileMenuOpen(false);
        setMobileOpen(false);
      }
      const typing =
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA";
      const commandK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";

      if ((commandK || event.key === "/") && !typing) {
        event.preventDefault();
        (mobileSearchRef.current ?? searchInputRef.current)?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2"
          aria-label="SenpaiSpace home"
        >
          <span
            className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-primary text-[11px] font-bold text-primary-foreground"
            aria-hidden="true"
          >
            画
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            SenpaiSpace
          </span>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary navigation">
          {navItems.map(({ label, href }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                to={href}
                className={cn(
                  "relative px-2 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors xl:px-3",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
                aria-current={active ? "page" : undefined}
              >
                {label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0.5 h-px bg-primary"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <form onSubmit={handleSearch} className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              ref={searchInputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              placeholder="Search titles"
              aria-label="Search titles"
              className="h-9 w-40 rounded-sm border border-border bg-card/40 pl-9 pr-10 text-sm text-foreground transition-all placeholder:text-muted-foreground focus:border-primary/50 focus:bg-background focus:outline-none xl:w-56 2xl:w-72"
            />
            <kbd className="pointer-events-none absolute right-2 top-1/2 hidden h-5 -translate-y-1/2 items-center rounded-sm border border-border px-1.5 font-mono text-[10px] text-muted-foreground sm:inline-flex">
              /
            </kbd>
          </form>

          <Link
            to="/library"
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm font-medium transition-colors",
              isActive("/library")
                ? "border-primary/50 bg-primary/10 text-primary"
                : "border-border bg-card/50 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
            )}
            aria-label={`Library (${entries.length} saved)`}
          >
            <Bookmark className="h-4 w-4" />
            <span className="hidden xl:inline">Library</span>
            {entries.length > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="rounded-full bg-secondary px-1.5 py-0.5 text-xs font-semibold tabular-nums text-secondary-foreground"
              >
                {entries.length}
              </motion.span>
            )}
          </Link>

          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((open) => !open)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card/50 text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Account menu"
                aria-expanded={profileMenuOpen}
              >
                {userAvatar ? (
                  <img src={userAvatar} alt={userDisplayName} className="h-6 w-6 rounded-sm object-cover" />
                ) : (
                  <span className="text-xs font-bold text-foreground">{userInitials}</span>
                )}
              </button>

              {profileMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-48 rounded-md border border-border/50 bg-card p-1 shadow-soft"
                  >
                    <div className="mb-1 border-b border-border/50 px-2 py-2">
                      <p className="truncate text-xs font-semibold text-foreground">{userDisplayName}</p>
                      {user.email && <p className="truncate text-xs text-muted-foreground">{user.email}</p>}
                    </div>
                    <Link to="/profile" role="menuitem" className="flex items-center gap-2 rounded-sm px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary/50 hover:text-foreground">
                      <User className="h-4 w-4" /> Profile
                    </Link>
                    <Link to="/library" role="menuitem" className="flex items-center gap-2 rounded-sm px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary/50 hover:text-foreground">
                      <Bookmark className="h-4 w-4" /> My Library
                    </Link>
                    <button type="button" role="menuitem" onClick={handleSignOut} className="flex w-full items-center gap-2 rounded-sm px-2 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-secondary/50 hover:text-foreground">
                      <LogOut className="h-4 w-4" /> Sign Out
                    </button>
                  </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              Sign in
            </Link>
          )}
        </div>

        <button
          className="rounded-md border border-border bg-card/50 p-2 text-muted-foreground transition-colors hover:bg-secondary/50 lg:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
          <div
            id="mobile-menu"
            className="border-t border-border/50 bg-background lg:hidden"
          >
            <div className="container space-y-4 py-4">
              <form onSubmit={handleSearch} className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  ref={mobileSearchRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  type="search"
                  placeholder="Search titles or genres..."
                  aria-label="Search titles"
                  className="h-10 w-full rounded-md border border-border bg-card pl-10 pr-4 text-sm placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none"
                />
              </form>

              <nav className="grid grid-cols-2 gap-x-4" aria-label="Mobile navigation">
                {navItems.map(({ label, href }) => {
                  const active = isActive(href);
                  return (
                    <Link
                      key={href}
                      to={href}
                      className={cn(
                        "flex items-center justify-between border-b border-border/40 py-2.5 text-sm font-medium transition-colors",
                        active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      {label}
                      <span aria-hidden="true" className="text-muted-foreground">
                        →
                      </span>
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2 pt-1">
                <Link to="/library" className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md border border-border text-sm font-medium text-foreground">
                  <Bookmark className="h-4 w-4" /> Library ({entries.length})
                </Link>
                <Link
                  to={user ? "/profile" : "/login"}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md bg-primary text-sm font-semibold text-primary-foreground"
                >
                  <User className="h-4 w-4" /> {user ? "Profile" : "Sign in"}
                </Link>
              </div>
            </div>
          </div>
        )}
    </header>
  );
}
