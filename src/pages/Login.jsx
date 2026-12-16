import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { isInstitutionalEmail } from "@/lib/utils";
import { friendlyAuthError } from "@/lib/errors";

export default function Login() {
  const { isAllowed, user, loading, login, loginWithGoogle, resendVerification, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const dest = location.state?.from || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [needsVerify, setNeedsVerify] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!loading && isAllowed) return <Navigate to={dest} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setInfo(""); setNeedsVerify(false);
    if (!isInstitutionalEmail(email)) return setError("Use your institutional email ending in @ac.bd.");
    if (!password) return setError("Enter your password.");
    setBusy(true);
    try {
      const verified = await login(email, password);
      if (verified) navigate(dest, { replace: true });
      else setNeedsVerify(true);
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setError(""); setInfo("");
    setBusy(true);
    try {
      await loginWithGoogle();
      navigate(dest, { replace: true });
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleResend = async () => {
    try {
      await resendVerification();
      setInfo("Verification email sent. Check your inbox and spam folder, then sign in again.");
      await logout();
      setNeedsVerify(false);
    } catch (err) {
      setError(friendlyAuthError(err));
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Sign in</CardTitle>
          <CardDescription>Use your institutional email address.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
            {info && <Alert variant="success"><AlertDescription>{info}</AlertDescription></Alert>}
            {needsVerify && user && (
              <Alert>
                <AlertDescription className="space-y-2">
                  <p>Your email is not verified yet. Open the verification link we sent to <strong>{user.email}</strong>, then sign in again.</p>
                  <Button type="button" size="sm" variant="outline" onClick={handleResend}>Resend verification email</Button>
                </AlertDescription>
              </Alert>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" placeholder="student@iiuc.ac.bd"
                value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" autoComplete="current-password"
                value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
            <Button type="button" variant="outline" className="w-full" onClick={handleGoogle} disabled={busy}>
              Continue with Google
            </Button>
          </form>
          <p className="mt-5 text-sm text-muted-foreground">
            New here? <Link to="/register" className="font-medium text-primary underline-offset-4 hover:underline">Create an account</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
