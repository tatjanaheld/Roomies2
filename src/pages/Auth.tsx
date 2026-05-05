import { useState, FormEvent, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { Heart, Mail, Lock, User as UserIcon, Loader2 } from "lucide-react";

const emailSchema = z.string().trim().email({ message: "Ungültige E-Mail" }).max(255);
const passwordSchema = z
  .string()
  .min(6, { message: "Passwort muss mindestens 6 Zeichen haben" })
  .max(72, { message: "Passwort zu lang" });
const nameSchema = z.string().trim().min(1, { message: "Name erforderlich" }).max(60);

export default function Auth() {
  const nav = useNavigate();
  const { session, loading } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && session) nav("/", { replace: true });
  }, [session, loading, nav]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const emailParsed = emailSchema.safeParse(email);
      if (!emailParsed.success) {
        toast({ title: "Fehler", description: emailParsed.error.issues[0].message, variant: "destructive" });
        return;
      }
      const pwParsed = passwordSchema.safeParse(password);
      if (!pwParsed.success) {
        toast({ title: "Fehler", description: pwParsed.error.issues[0].message, variant: "destructive" });
        return;
      }

      if (mode === "signup") {
        const nameParsed = nameSchema.safeParse(name);
        if (!nameParsed.success) {
          toast({ title: "Fehler", description: nameParsed.error.issues[0].message, variant: "destructive" });
          return;
        }
        const { error } = await supabase.auth.signUp({
          email: emailParsed.data,
          password: pwParsed.data,
          options: {
            data: { name: nameParsed.data },
          },
        });
        if (error) throw error;
        toast({ title: "Konto erstellt!", description: "Bitte E-Mail bestätigen, dann einloggen." });
        setMode("login");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: emailParsed.data,
          password: pwParsed.data,
        });
        if (error) throw error;
        nav("/", { replace: true });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unbekannter Fehler";
      toast({ title: "Fehler", description: msg, variant: "destructive" });
    } finally {
      setBusy(false);
    }
  };

  const onGoogle = async () => {
    setBusy(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: "de.azubiconnect.buddy://callback" },
      });
      if (error) throw error;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Google-Login fehlgeschlagen";
      toast({ title: "Fehler", description: msg, variant: "destructive" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-secondary/60 flex items-center justify-center md:p-6">
      <div className="relative w-full h-[100dvh] md:h-[860px] md:max-h-[92vh] md:w-[420px] md:rounded-[2.5rem] md:shadow-card-soft md:border md:border-border bg-background overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto scroll-clean px-6 pt-10 pb-8 flex flex-col justify-center">
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand-gradient flex items-center justify-center shadow-btn-brand">
              <Heart className="w-7 h-7 text-white" fill="currentColor" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold tracking-tight">
              Room<span className="text-primary">ies</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {mode === "login" ? "Willkommen zurück" : "Konto erstellen"}
            </p>
          </div>

          <form onSubmit={onSubmit} className="mt-6 space-y-3">
            {mode === "signup" && (
              <Field icon={<UserIcon className="w-4 h-4" />}>
                <input
                  type="text"
                  placeholder="Vorname"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm"
                  autoComplete="given-name"
                  required
                />
              </Field>
            )}
            <Field icon={<Mail className="w-4 h-4" />}>
              <input
                type="email"
                placeholder="E-Mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent outline-none text-sm"
                autoComplete="email"
                required
              />
            </Field>
            <Field icon={<Lock className="w-4 h-4" />}>
              <input
                type="password"
                placeholder="Passwort"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent outline-none text-sm"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                required
              />
            </Field>

            <button
              type="submit"
              disabled={busy}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-brand-gradient text-white font-semibold shadow-btn-brand active:scale-95 transition disabled:opacity-60"
            >
              {busy && <Loader2 className="w-4 h-4 animate-spin" />}
              {mode === "login" ? "Einloggen" : "Konto erstellen"}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex-1 h-px bg-border" />
            oder
            <div className="flex-1 h-px bg-border" />
          </div>

          <button
            onClick={onGoogle}
            disabled={busy}
            className="w-full inline-flex items-center justify-center gap-3 px-5 py-3 rounded-full bg-card border border-border text-foreground font-semibold active:scale-95 transition disabled:opacity-60"
          >
            <GoogleIcon /> Mit Google fortfahren
          </button>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            {mode === "login" ? "Noch kein Konto?" : "Schon ein Konto?"}{" "}
            <button
              type="button"
              onClick={() => setMode(mode === "login" ? "signup" : "login")}
              className="font-semibold text-primary"
            >
              {mode === "login" ? "Registrieren" : "Einloggen"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

const Field = ({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) => (
  <label className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-secondary border border-border focus-within:ring-2 focus-within:ring-primary/30">
    <span className="text-muted-foreground">{icon}</span>
    {children}
  </label>
);

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.17-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.71v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.61z" />
    <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.85.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z" />
    <path fill="#FBBC05" d="M3.97 10.71A5.4 5.4 0 0 1 3.68 9c0-.59.1-1.17.29-1.71V4.96H.96A9 9 0 0 0 0 9c0 1.45.35 2.82.96 4.04l3.01-2.33z" />
    <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.96l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z" />
  </svg>
);
