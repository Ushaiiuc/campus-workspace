import { Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { isFirebaseConfigured } from "@/lib/firebase";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="container flex-1 py-8 sm:py-12">
        {!isFirebaseConfigured && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>
              Firebase is not configured. Copy <code>.env.example</code> to <code>.env</code> and add your project values.
            </AlertDescription>
          </Alert>
        )}
        <Outlet />
      </main>
      <footer className="border-t bg-card">
        <div className="container py-5 text-sm text-muted-foreground">
          Campus Workspace · CSE-2340 Software Development I · International Islamic University Chittagong
        </div>
      </footer>
    </div>
  );
}
