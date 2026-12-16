import { Link } from "react-router-dom";
import { ShieldCheck, NotebookPen, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

const features = [
  { icon: MailCheck, title: "Institutional sign-in", text: "Use your @ac.bd email. We send a verification link before you can enter." },
  { icon: NotebookPen, title: "Notes that stay with you", text: "Add, edit and delete notes. They are saved to your account and ready after you refresh." },
  { icon: ShieldCheck, title: "Private by design", text: "Only you can read or change your notes, enforced by Firestore Security Rules." },
];

export default function Home() {
  const { isAllowed } = useAuth();
  return (
    <div>
      <section className="max-w-2xl py-6 sm:py-12">
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">A quiet place for your course notes.</h1>
        <p className="mt-5 text-lg text-muted-foreground">
          Campus Workspace gives every student a private notes area, protected by your university email.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {isAllowed ? (
            <Button asChild size="lg"><Link to="/dashboard">Open dashboard</Link></Button>
          ) : (
            <>
              <Button asChild size="lg"><Link to="/login">Sign in</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/register">Create an account</Link></Button>
            </>
          )}
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3" aria-label="Features">
        {features.map(({ icon: Icon, title, text }) => (
          <Card key={title}>
            <CardHeader>
              <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
              <CardTitle className="pt-2">{title}</CardTitle>
              <CardDescription>{text}</CardDescription>
            </CardHeader>
            <CardContent />
          </Card>
        ))}
      </section>
    </div>
  );
}
