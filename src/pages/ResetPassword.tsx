import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, KeyRound, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

type RecoveryStatus = "checking" | "ready" | "invalid" | "complete";

const hasRecoveryMarker = () => {
  const hashParams = new URLSearchParams(window.location.hash.slice(1));
  const searchParams = new URLSearchParams(window.location.search);
  return hashParams.get("type") === "recovery" || searchParams.get("type") === "recovery";
};

const ResetPassword = () => {
  const [status, setStatus] = useState<RecoveryStatus>(() => hasRecoveryMarker() ? "checking" : "invalid");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    const recoveryLink = hasRecoveryMarker();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active || !session) return;
      if (event === "PASSWORD_RECOVERY" || (recoveryLink && (event === "SIGNED_IN" || event === "INITIAL_SESSION"))) {
        setStatus("ready");
      }
    });

    if (recoveryLink) {
      void supabase.auth.getSession().then(({ data, error }) => {
        if (!active) return;
        setStatus(!error && data.session ? "ready" : "invalid");
      }).catch(() => {
        if (active) setStatus("invalid");
      });
    } else {
      setStatus("invalid");
    }

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    if (password.length < 6) {
      setErrorMessage("Your password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("The passwords do not match.");
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setPassword("");
      setConfirmPassword("");
      setStatus("complete");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Unable to update your password. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            {status === "complete" ? <CheckCircle2 className="h-6 w-6" /> : <KeyRound className="h-6 w-6" />}
          </div>
          <CardTitle>
            {status === "complete" ? "Password updated" : "Reset your password"}
          </CardTitle>
          <CardDescription>
            {status === "checking" && "Checking your password reset link…"}
            {status === "ready" && "Choose a new password for your account."}
            {status === "invalid" && "This password reset link is invalid or has expired."}
            {status === "complete" && "Your new password is ready to use."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {status === "checking" && (
            <div className="flex justify-center py-4" role="status" aria-label="Checking reset link">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
            </div>
          )}

          {status === "ready" && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="reset-password">New password</Label>
                <div className="relative">
                  <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="reset-password"
                    type="password"
                    className="pl-9"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="new-password"
                    minLength={6}
                    required
                    autoFocus
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reset-password-confirm">Confirm new password</Label>
                <Input
                  id="reset-password-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
              </div>
              {errorMessage && <p className="text-sm text-destructive" role="alert">{errorMessage}</p>}
              <Button type="submit" className="w-full" disabled={saving}>
                {saving ? "Updating password…" : "Update password"}
              </Button>
            </form>
          )}

          {status === "invalid" && (
            <Button asChild className="w-full">
              <Link to="/auth">Request a new reset link</Link>
            </Button>
          )}

          {status === "complete" && (
            <Button asChild className="w-full">
              <Link to="/dashboard">Continue to your account</Link>
            </Button>
          )}
        </CardContent>
      </Card>
    </main>
  );
};

export default ResetPassword;