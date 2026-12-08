import React, { useState } from 'react';
import { auth } from '../firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup, 
  GoogleAuthProvider, 
  signInAnonymously 
} from 'firebase/auth';
import { FiArrowUpRight, FiCheck, FiEye, FiEyeOff, FiLock, FiMail, FiTrendingUp } from 'react-icons/fi';

const getAuthErrorMessage = (error: unknown) => {
  if (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === 'auth/unauthorized-domain'
  ) {
    return `This domain (${window.location.hostname}) is not authorized for Firebase Authentication. Add it in Firebase Console > Authentication > Settings > Authorized domains.`;
  }

  return error instanceof Error ? error.message : String(error);
};

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (error: unknown) {
      setError(getAuthErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    setLoading(true);
    setError('');
    
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      console.log('User signed in:', result.user);
    } catch (error: unknown) {
      console.error('Error signing in with Google:', error);
      setError(getAuthErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const signInAsGuest = async () => {
    setLoading(true);
    setError('');
    
    try {
      const result = await signInAnonymously(auth);
      console.log('Anonymous user signed in:', result.user);
    } catch (error: unknown) {
      console.error('Error signing in anonymously:', error);
      setError(getAuthErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5f4f1] px-4 py-6 sm:px-8 sm:py-10">
      <div className="pointer-events-none absolute -left-32 top-12 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-amber-100/60 blur-3xl" />
      <div className="relative mx-auto grid min-h-[min(780px,calc(100vh-3rem))] w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-[0_32px_100px_-40px_rgba(40,34,72,0.35)] lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#4d36bd] via-[#39258e] to-[#211b58] p-10 text-white sm:p-12 lg:flex xl:p-16">
          <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'radial-gradient(#fff 0.7px, transparent 0.7px)', backgroundSize: '18px 18px' }} />
          <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-44 -left-24 h-96 w-96 rounded-full bg-fuchsia-400/20 blur-3xl" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-indigo-700 shadow-lg shadow-indigo-950/20">
              <FiArrowUpRight size={24} aria-hidden="true" />
            </div>
            <span className="text-lg font-semibold tracking-tight">New Reality</span>
          </div>

          <div className="relative z-10 my-10">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-2 text-xs font-medium tracking-wide text-violet-100">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)]" />
              YOUR PERSONAL GROWTH SPACE
            </div>
            <h2 className="max-w-lg text-4xl font-semibold leading-[1.08] tracking-[-0.04em] xl:text-[3.4rem]">
              Small steps.<br />
              <span className="text-violet-200">A life that feels</span><br />
              more like yours.
            </h2>
            <p className="mt-6 max-w-sm text-base leading-7 text-indigo-100/75">
              Make your goals feel closer with a simple plan, thoughtful reflection, and a little consistency.
            </p>

            <div className="relative mt-11 max-w-md rounded-2xl border border-white/15 bg-white/[0.08] p-5 shadow-2xl shadow-indigo-950/20 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-violet-200/80">A practice, not a race</p>
                  <p className="mt-2 text-lg font-medium tracking-tight">Progress starts here</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300/15 text-emerald-200">
                  <FiTrendingUp size={23} aria-hidden="true" />
                </div>
              </div>
              <div className="mt-6 flex items-center gap-2">
                <div className="h-1.5 flex-1 rounded-full bg-white/15"><div className="h-full w-1/3 rounded-full bg-gradient-to-r from-emerald-300 to-teal-200" /></div>
                <span className="text-[11px] text-indigo-100/65">one step at a time</span>
              </div>
              <div className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-amber-300 text-amber-950 shadow-lg">
                <FiCheck size={16} aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-indigo-200/60">
            <span>Thoughtful progress, at your own pace.</span>
            <span>01 — BEGIN</span>
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-12 xl:px-16">
          <div className="w-full max-w-md">
            <div className="mb-9 flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/20">
                <FiArrowUpRight size={22} aria-hidden="true" />
              </div>
              <span className="text-lg font-semibold tracking-tight text-slate-900">New Reality</span>
            </div>

            <div className="mb-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
                {isSignUp ? 'Your next chapter' : 'Your journey continues'}
              </p>
              <h1 className="text-[2rem] font-semibold tracking-[-0.035em] text-slate-900">
                {isSignUp ? 'Create your account' : 'Welcome back'}
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {isSignUp ? 'Start building a life that feels more like you.' : 'Sign in to pick up where you left off.'}
              </p>
            </div>

            {error && (
              <div role="alert" className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-5 text-rose-700">
                {error}
              </div>
            )}

            <form onSubmit={handleEmailLogin} className="space-y-5">
              <div>
                <label htmlFor="login-email" className="mb-2 block text-sm font-medium text-slate-700">Email address</label>
                <div className="relative">
                  <FiMail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} aria-hidden="true" />
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="login-password" className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                <div className="relative">
                  <FiLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} aria-hidden="true" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete={isSignUp ? 'new-password' : 'current-password'}
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    placeholder="At least 6 characters"
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 transition hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  >
                    {showPassword ? <FiEyeOff size={17} aria-hidden="true" /> : <FiEye size={17} aria-hidden="true" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 hover:shadow-indigo-600/30 focus:outline-none focus:ring-4 focus:ring-indigo-500/25 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Please wait…' : (isSignUp ? 'Create account' : 'Sign in')}
              </button>
            </form>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-medium text-slate-400">OR CONTINUE WITH</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={signInWithGoogle}
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>
              <button
                type="button"
                onClick={signInAsGuest}
                disabled={loading}
                className="w-full rounded-xl border border-transparent py-3 text-sm font-semibold text-slate-500 transition hover:border-slate-200 hover:bg-slate-50 hover:text-slate-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Continue as guest
              </button>
            </div>

            <p className="mt-7 text-center text-sm text-slate-500">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                disabled={loading}
                className="font-semibold text-indigo-600 transition hover:text-indigo-700 focus:outline-none focus:underline disabled:cursor-not-allowed"
              >
                {isSignUp ? 'Sign in' : 'Sign up'}
              </button>
            </p>

            {!isSignUp && (
              <p className="mt-5 text-center text-xs leading-5 text-slate-400">
                Try guest access for a quick look, or create an account to keep your progress.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Login;
