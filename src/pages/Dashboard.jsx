import { Link } from "react-router-dom";
import { NotebookPen, Clock, FileText } from "lucide-react";
import PageHeading from "@/components/PageHeading";
import SummaryCard from "@/components/SummaryCard";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";
import { formatDate } from "@/lib/utils";

export default function Dashboard() {
  const { user } = useAuth();
  const { notes, loading, error } = useNotes(user.uid);
  const latest = notes[0];
  const name = user.email.split("@")[0];

  return (
    <div>
      <PageHeading title={`Welcome, ${name}`} description="Here is a quick look at your notes.">
        <Button asChild><Link to="/notes">Manage notes</Link></Button>
      </PageHeading>

      {error && <Alert variant="destructive" className="mb-6"><AlertDescription>{error}</AlertDescription></Alert>}

      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryCard icon={NotebookPen} label="Total notes" value={loading ? "…" : notes.length} />
        <SummaryCard icon={FileText} label="Latest note" value={loading ? "…" : latest?.title ?? "None yet"} />
        <SummaryCard icon={Clock} label="Last added" value={loading ? "…" : latest ? formatDate(latest.createdAt) : "—"} />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent notes</CardTitle>
          <CardDescription>Your three newest notes.</CardDescription>
        </CardHeader>
        <CardContent>
          {!loading && notes.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              You have no notes yet. <Link to="/notes" className="font-medium text-primary hover:underline">Write your first note</Link>.
            </p>
          ) : (
            <ul className="divide-y">
              {notes.slice(0, 3).map((n) => (
                <li key={n.id} className="py-3">
                  <p className="font-medium">{n.title}</p>
                  <p className="line-clamp-2 text-sm text-muted-foreground">{n.content}</p>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
