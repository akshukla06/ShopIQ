'use client';

import React, { useState } from 'react';
import {
  Loader2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Bell,
  Store,
  Mail,
  Lock,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useToast } from '@/context/toast-context';
import { ShopIQLogo } from '@/components/brand/ShopIQLogo';

interface RebelAuthProps {
  initialMode?: 'signup' | 'signin' | 'forgot';
  onSuccess?: () => void;
  isModal?: boolean;
}

export function RebelAuth({
  initialMode = 'signin',
  onSuccess,
}: RebelAuthProps) {
  const [isSignUp, setIsSignUp] = useState(initialMode === 'signup');
  const [isForgotPassword, setIsForgotPassword] = useState(initialMode === 'forgot');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { signInWithEmail, signUpWithEmail, signInWithGoogle, resetPassword } = useAuth();
  const { showToast } = useToast();

  const formatFirebaseError = (err: any): string => {
    const code = err?.code || '';
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return 'Invalid email or password. Please verify your credentials.';
      case 'auth/email-already-in-use':
        return 'An account with this email already exists. Try signing in.';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters long.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/popup-closed-by-user':
        return 'Google Sign-In popup was closed before completing.';
      case 'auth/network-request-failed':
        return 'Network connection error. Please check your internet connection.';
      default:
        return err?.message || 'An unexpected error occurred during authentication.';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (isForgotPassword) {
      if (!email) {
        setErrorMessage('Please enter your email to receive a password reset link.');
        return;
      }

      try {
        setSubmitting(true);
        await resetPassword(email);
        showToast({
          title: 'Password Reset Email Sent',
          description: `Recovery instructions dispatched to ${email}`,
          type: 'info',
        });
        setIsForgotPassword(false);
        onSuccess?.();
      } catch (err: any) {
        setErrorMessage(formatFirebaseError(err));
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (!email || !password) {
      setErrorMessage('Please fill in your email and password.');
      return;
    }

    if (isSignUp && confirmPassword && password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please verify your entries.');
      return;
    }

    try {
      setSubmitting(true);
      if (isSignUp) {
        await signUpWithEmail(email, password, name || email.split('@')[0]);
        showToast({
          title: 'Welcome to ShopIQ!',
          description: `Account created for ${email}. Watchlists and drop alerts unlocked.`,
          type: 'success',
        });
      } else {
        await signInWithEmail(email, password);
        showToast({
          title: 'Welcome Back!',
          description: `Signed in as ${email}. Your watchlists and deal alerts are active.`,
          type: 'success',
        });
      }
      onSuccess?.();
    } catch (err: any) {
      setErrorMessage(formatFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage(null);
    setSubmitting(true);
    try {
      await signInWithGoogle();
      showToast({
        title: 'Signed in with Google!',
        description: 'Your ShopIQ watchlist and deal alerts are ready.',
        type: 'success',
      });
      onSuccess?.();
    } catch (err: any) {
      if (err?.code !== 'auth/popup-closed-by-user') {
        setErrorMessage(formatFirebaseError(err));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="shopiq-card w-full overflow-hidden flex flex-col md:flex-row">
      {/* Left Showcase */}
      <div className="md:w-[40%] p-8 bg-gradient-to-br from-[#3A1063] via-[#6E1D86] to-[#B81D78] text-white flex flex-col justify-between">
        <div className="space-y-6">
          <div className="inline-flex items-center px-3.5 py-2 rounded-2xl bg-white shadow-sm">
            <ShopIQLogo size="sm" />
          </div>

          <div className="space-y-2 pt-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Smart Shopping Account</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-tight">
              Never overpay online again.
            </h2>
            <p className="text-sm text-white/90 leading-relaxed prose-copy">
              Save products to your watchlist, compare live multi-store prices, and get notified on genuine drops.
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-8">
          <div className="flex items-center gap-3 text-xs font-medium">
            <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
              <Store className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <span>17+ live Indian retail &amp; global URL scans</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-medium">
            <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
              <TrendingDown className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <span>Real-time cross-store lowest price finder</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-medium">
            <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
              <Bell className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <span>Instant target price drop alerts</span>
          </div>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex-1 p-6 sm:p-8 md:p-10 flex flex-col justify-between bg-[var(--bg-surface)]">
        <div>
          {!isForgotPassword && (
            <div className="inline-flex p-1 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] mb-6">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(false);
                  setErrorMessage(null);
                }}
                className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  !isSignUp
                    ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(true);
                  setErrorMessage(null);
                }}
                className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  isSignUp
                    ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                Create Account
              </button>
            </div>
          )}

          <div className="mb-6">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {isForgotPassword
                ? 'Reset your password'
                : isSignUp
                ? 'Create your ShopIQ account'
                : 'Welcome back to ShopIQ'}
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-1.5 prose-copy">
              {isForgotPassword
                ? 'Enter your email address and we will send a recovery link.'
                : isSignUp
                ? 'Sync your watchlist, saved comparisons, and price drop alerts.'
                : 'Sign in to access your watchlist, saved comparisons, and alerts.'}
            </p>
          </div>

          {errorMessage && (
            <div
              className="mb-5 p-3.5 rounded-xl bg-[var(--color-error-soft)] border border-[var(--color-error)]/30 text-xs font-semibold text-[var(--color-error)] flex items-center gap-2.5 animate-fade-in"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--color-error)] shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && !isForgotPassword && (
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.75} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Akhil Shukla"
                    className="input-field pl-11"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.75} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field pl-11"
                />
              </div>
            </div>

            {!isForgotPassword && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    Password
                  </label>
                  {!isSignUp && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsForgotPassword(true);
                        setErrorMessage(null);
                      }}
                      className="text-xs font-semibold text-[var(--color-primary)] hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.75} />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field pl-11"
                  />
                </div>
              </div>
            )}

            {isSignUp && !isForgotPassword && (
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.75} />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field pl-11"
                  />
                </div>
              </div>
            )}

            <button type="submit" disabled={submitting} className="btn-primary w-full mt-2">
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} />
                  <span>Please wait...</span>
                </>
              ) : (
                <>
                  <span>
                    {isForgotPassword
                      ? 'Send Recovery Link'
                      : isSignUp
                      ? 'Create Account'
                      : 'Sign In to ShopIQ'}
                  </span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </>
              )}
            </button>
          </form>

          {!isForgotPassword && (
            <>
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[var(--border-subtle)]" />
                </div>
                <div className="relative flex justify-center text-xs uppercase font-semibold">
                  <span className="bg-[var(--bg-surface)] px-3 text-[var(--text-muted)]">
                    or continue with
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={handleGoogleSignIn}
                className="btn-secondary w-full text-sm"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>
            </>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
          {isForgotPassword ? (
            <button
              type="button"
              onClick={() => {
                setIsForgotPassword(false);
                setErrorMessage(null);
              }}
              className="text-[var(--color-primary)] hover:underline font-semibold cursor-pointer"
            >
              ← Back to Sign In
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[var(--color-success)]" strokeWidth={1.75} />
              <span>Secured by Firebase Auth</span>
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              setIsForgotPassword(false);
              setIsSignUp(!isSignUp);
              setErrorMessage(null);
            }}
            className="text-[var(--color-primary)] hover:underline font-semibold cursor-pointer"
          >
            {isSignUp ? 'Already have an account? Sign In' : 'New here? Create Account'}
          </button>
        </div>
      </div>
    </div>
  );
}
