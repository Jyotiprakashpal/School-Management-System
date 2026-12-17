import { FormEvent, useMemo, useState } from "react";
import { API_BASE, API_ENDPOINTS } from "../api/endpoints";
import { post } from "../api/methods";

export default function ResetPassword() {
  const token = useMemo(() => new URLSearchParams(window.location.hash.split("?")[1] || "").get("token") || "", []);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!token) return setError("This reset link is missing its security token.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (password !== confirmation) return setError("Passwords do not match.");

    setLoading(true);
    try {
      await post(`${API_BASE}${API_ENDPOINTS.RESET_PASSWORD}`, { token, newPassword: password });
      setSuccess(true);
    } catch (resetError) {
      setError(resetError instanceof Error ? resetError.message : "Unable to reset the password.");
    } finally {
      setLoading(false);
    }
  };

  return <main className="relative grid min-h-screen place-items-center overflow-hidden bg-slate-950 bg-cover bg-center px-4 py-8" style={{ backgroundImage: "url('/assets/school-campus.jpg')" }}>
    <div className="absolute inset-0 bg-gradient-to-br from-slate-950/45 via-violet-950/30 to-slate-950/50" aria-hidden="true" />
    <div className="absolute -left-24 top-10 size-72 rounded-full bg-violet-500/25 blur-3xl" aria-hidden="true" />
    <div className="absolute -right-20 bottom-0 size-80 rounded-full bg-cyan-400/20 blur-3xl" aria-hidden="true" />
    <section className="relative w-full max-w-md rounded-3xl border border-white/30 bg-white/95 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-8">
      {success ? <>
        <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-emerald-100 text-2xl text-emerald-600">✓</div>
        <h1 className="text-2xl font-extrabold text-slate-900">Password updated</h1>
        <p className="mt-2 text-sm text-slate-500">Your password has been changed successfully. You can now sign in.</p>
        <button type="button" onClick={() => { window.location.hash = "/login"; }} className="mt-6 h-11 w-full rounded-xl bg-violet-600 px-4 font-bold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-700">Go to login</button>
      </> : <>
        <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-violet-100 text-violet-600">🔒</div>
        <h1 className="text-2xl font-extrabold text-slate-900">Reset your password</h1>
        <p className="mt-2 text-sm text-slate-500">Choose a new password for your account.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm font-semibold text-slate-700">New password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={8} required className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100" /></label>
          <label className="block text-sm font-semibold text-slate-700">Confirm password<input type="password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} minLength={8} required className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100" /></label>
          {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600">{error}</p>}
          <button type="submit" disabled={loading} className="h-11 w-full rounded-xl bg-violet-600 px-4 font-bold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60">{loading ? "Updating…" : "Update password"}</button>
        </form>
      </>}
    </section>
  </main>;
}
