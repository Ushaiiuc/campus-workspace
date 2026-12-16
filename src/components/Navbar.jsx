import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { BookOpen, LogOut, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const linkClass = ({ isActive }) =>
  cn(
    "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent",
    isActive ? "bg-accent text-accent-foreground underline decoration-2 underline-offset-8" : "text-muted-foreground"
  );

export default function Navbar() {
  const { user, isAllowed, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const close = () => setOpen(false);

  const handleSignOut = async () => {
    await logout();
    close();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" onClick={close} className="flex items-center gap-2 font-display text-lg font-semibold">
          <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
          Campus Workspace
        </Link>

        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        <nav
          aria-label="Main"
          className={cn(
            "absolute left-0 right-0 top-16 flex-col gap-1 border-b bg-card p-4 md:static md:flex md:flex-row md:items-center md:border-0 md:p-0",
            open ? "flex" : "hidden"
          )}
        >
          <NavLink to="/" end className={linkClass} onClick={close}>Home</NavLink>
          {isAllowed ? (
            <>
              <NavLink to="/dashboard" className={linkClass} onClick={close}>Dashboard</NavLink>
              <NavLink to="/notes" className={linkClass} onClick={close}>My Notes</NavLink>
              <span className="px-3 py-2 text-sm text-muted-foreground md:ml-2 md:max-w-[220px] md:truncate" title={user.email}>
                {user.email}
              </span>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4" /> Sign out
              </Button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass} onClick={close}>Sign in</NavLink>
              <NavLink to="/register" className={linkClass} onClick={close}>Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
