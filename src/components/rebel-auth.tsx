'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Settings, Cloud, Loader2, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useToast } from '@/context/toast-context';

interface RebelAuthProps {
  initialMode?: 'signup' | 'signin' | 'forgot';
  onSuccess?: () => void;
  isModal?: boolean;
}

export function RebelAuth({
  initialMode = 'signup',
  onSuccess,
  isModal = false,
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
        setErrorMessage('Please enter your email to receive a password reset key.');
        return;
      }

      try {
        setSubmitting(true);
        await resetPassword(email);
        showToast({
          title: 'Password Reset Email Sent! 📬',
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
      setErrorMessage('Please fill in all required credentials.');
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
          title: 'Welcome to the Movement, Rebel! ⚡',
          description: `Account activated for ${email}. Live price tracking and drop alerts unlocked.`,
          type: 'success',
        });
      } else {
        await signInWithEmail(email, password);
        showToast({
          title: 'Welcome Back, Rebel! 🚀',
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
        title: 'Authenticated with Google! ⚡',
        description: 'Your Rebel price radar and deal trackers are ready.',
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
    <div className="w-full rebel-parchment rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(40,20,10,0.65)] border-2 border-[#D8C7B4] flex flex-col md:flex-row relative">
      {/* ========================================================= */}
      {/* LEFT VERTICAL FROSTED CYBER STRIP                          */}
      {/* ========================================================= */}
      <div className="rebel-frosted-strip flex flex-row md:flex-col justify-between items-center py-5 px-4 md:py-9 md:px-5 shrink-0 border-b md:border-b-0 border-[#38BDF8]/30 w-full md:w-[130px] lg:w-[145px]">
        {/* Top Header Pill */}
        <div className="flex flex-col items-center">
          <span className="text-[11px] font-black tracking-widest text-[#0284C7] bg-white/50 backdrop-blur-sm px-3 py-1 rounded-md border border-[#38BDF8]/50 shadow-[0_0_12px_rgba(56,189,248,0.35)] uppercase text-center select-none font-sans">
            FIREBASE AUTH
          </span>
        </div>

        {/* Stacked Circular Badges */}
        <div className="flex flex-row md:flex-col items-center gap-4 my-3 md:my-6">
          {/* 1. Avatar Icon Badge */}
          <div
            className="w-12 h-12 rounded-full bg-[#E07A5F] border-2 border-white/70 shadow-[0_3px_12px_rgba(224,122,95,0.45)] flex items-center justify-center transition-transform hover:scale-105"
            title="Rebel Profile"
          >
            <User className="w-6 h-6 text-[#341C11]" strokeWidth={2.4} />
          </div>

          {/* 2. Settings Cog Badge */}
          <div
            className="w-12 h-12 rounded-full bg-[#C86646] border border-white/50 shadow-[0_3px_12px_rgba(200,102,70,0.35)] flex items-center justify-center relative transition-transform hover:scale-105"
            title="Configured Engine"
          >
            <Settings className="w-5 h-5 text-[#F8F3EA]" strokeWidth={2.2} />
            <span className="absolute w-1.5 h-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_6px_#38BDF8]" />
          </div>

          {/* 3. Cloud Icon Badge */}
          <div
            className="w-12 h-12 rounded-full bg-[#38BDF8]/25 border-1.5 border-[#38BDF8]/80 shadow-[0_0_15px_rgba(56,189,248,0.6)] flex items-center justify-center transition-transform hover:scale-105"
            title="Cloud Sync"
          >
            <Cloud className="w-6 h-6 text-[#0284C7]" strokeWidth={2.3} />
          </div>
        </div>

        {/* Bottom Rotated Vertical Text */}
        <div className="hidden md:flex items-center justify-center py-2">
          <span className="rebel-vertical-text text-[10px] font-black uppercase text-[#C86646] tracking-[0.28em] select-none opacity-85">
            FIREBASE AUTH // THE UNVEILED
          </span>
        </div>

        {/* Mobile horizontal mini indicator */}
        <div className="md:hidden text-[10px] font-bold text-[#C86646] tracking-wider uppercase">
          // SECURED
        </div>
      </div>

      {/* ========================================================= */}
      {/* MAIN REBEL WORKSPACE CANVAS                                */}
      {/* ========================================================= */}
      <div className="flex-1 p-6 sm:p-9 md:p-11 flex flex-col justify-between relative">
        <div>
          {/* Headline */}
          <div className="mb-6">
            <h1 className="font-rebel text-3xl sm:text-4xl md:text-[46px] font-black text-[#311A0F] tracking-wide uppercase leading-none drop-shadow-sm">
              {isForgotPassword
                ? 'RESTORE ACCESS, REBEL!'
                : isSignUp
                ? 'JOIN US, REBEL!'
                : 'WELCOME BACK, REBEL!'}
            </h1>
            <p className="text-xs sm:text-sm text-[#6E4F3E] font-medium mt-2.5 max-w-lg leading-relaxed">
              {isForgotPassword
                ? 'Enter your registered email below to receive a secure recovery key.'
                : isSignUp
                ? 'Track lowest prices, predict drops, and save thousands across 14+ Indian retailers.'
                : 'Authenticate to access your synchronized watchlists, custom alerts and real-time deal feeds.'}
            </p>
          </div>

          {/* Error Banner */}
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 p-3.5 rounded-xl bg-[#DE6B48]/15 border-1.5 border-[#DE6B48]/50 text-xs font-semibold text-[#8B2312] flex items-center gap-2.5 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#DE6B48] shrink-0 animate-ping" />
              <span>{errorMessage}</span>
            </motion.div>
          )}

          {/* ======================================================= */}
          {/* THE STEPPED DARK ESPRESSO FORM BLOCK                    */}
          {/* ======================================================= */}
          <div className="relative">
            {/* The layered dark brown geometric container */}
            <div
              className="relative bg-[#341C11] rounded-2xl p-5 sm:p-7 shadow-[0_14px_36px_rgba(52,28,17,0.38)] border border-[#4A291A]"
              style={{
                // Stepped geometric contour on wide screens matching the mockup
                clipPath: 'polygon(0 0, 100% 0, 100% 36%, 95% 36%, 95% 100%, 0 100%)',
              }}
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name (Sign Up only) */}
                {isSignUp && !isForgotPassword && (
                  <div>
                    <label className="block text-xs font-semibold text-[#F5ECE0] tracking-wider uppercase mb-1.5 font-sans">
                      Rebel Handle / Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Neo Hunter"
                      className="rebel-input-field w-full px-4 py-2.5 rounded-lg text-sm placeholder-[#F5ECE0]/40 font-medium"
                    />
                  </div>
                )}

                {/* Email Input */}
                <div>
                  <label className="block text-xs font-semibold text-[#F5ECE0] tracking-wider uppercase mb-1.5 font-sans">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rebel@shopiq.in"
                    className="rebel-input-field w-full px-4 py-2.5 rounded-lg text-sm placeholder-[#F5ECE0]/40 font-medium"
                  />
                </div>

                {/* Password Input */}
                {!isForgotPassword && (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-semibold text-[#F5ECE0] tracking-wider uppercase font-sans">
                        Password
                      </label>
                      {!isSignUp && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsForgotPassword(true);
                            setErrorMessage(null);
                          }}
                          className="text-[11px] font-medium text-[#38BDF8] hover:text-[#7DD3FC] underline underline-offset-2 transition-colors cursor-pointer"
                        >
                          Forgot Password?
                        </button>
                      )}
                    </div>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="rebel-input-field w-full px-4 py-2.5 rounded-lg text-sm placeholder-[#F5ECE0]/40 font-medium tracking-widest"
                    />
                  </div>
                )}

                {/* Create Password (Confirm Password in Sign Up) */}
                {isSignUp && !isForgotPassword && (
                  <div>
                    <label className="block text-xs font-semibold text-[#F5ECE0] tracking-wider uppercase mb-1.5 font-sans">
                      Create Password
                    </label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="rebel-input-field w-full px-4 py-2.5 rounded-lg text-sm placeholder-[#F5ECE0]/40 font-medium tracking-widest"
                    />
                  </div>
                )}

                {/* Action Button: EXECUTE SIGNUP / EXECUTE SIGN IN */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="rebel-btn-execute w-full py-3 sm:py-3.5 px-6 rounded-xl text-base sm:text-lg flex items-center justify-center gap-3 cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin text-white" />
                        <span>AUTHENTICATING...</span>
                      </>
                    ) : (
                      <>
                        <span>
                          {isForgotPassword
                            ? 'EXECUTE RECOVERY'
                            : isSignUp
                            ? 'EXECUTE SIGNUP'
                            : 'EXECUTE SIGN IN'}
                        </span>
                        <ArrowRight className="w-5 h-5 text-white" strokeWidth={2.6} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Google Sign In & Fast Options */}
          {!isForgotPassword && (
            <div className="mt-4 pt-3 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                disabled={submitting}
                onClick={handleGoogleSignIn}
                className="w-full sm:flex-1 py-2.5 px-4 bg-[#341C11]/90 hover:bg-[#2A150D] text-[#F5ECE0] border border-[#D5C2AD]/70 rounded-xl text-xs font-bold tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-sm hover:border-[#38BDF8]/60 hover:shadow-[0_0_12px_rgba(56,189,248,0.25)] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.1 9 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12s.7 2.3 1.9 4.7l3.7-2.9z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.1-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"
                  />
                </svg>
                <span className="uppercase">Continue with Google</span>
              </button>

              <div className="flex items-center gap-1.5 text-[11px] text-[#6E4F3E] font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#0284C7]" />
                <span>Firebase OAuth Secured</span>
              </div>
            </div>
          )}
        </div>

        {/* Mode Toggle Footer */}
        <div className="mt-6 pt-4 border-t border-[#D5C2AD]/70 flex flex-wrap items-center justify-between text-xs text-[#6E4F3E] font-medium">
          {isForgotPassword ? (
            <button
              onClick={() => {
                setIsForgotPassword(false);
                setErrorMessage(null);
              }}
              className="text-[#DF7149] hover:text-[#C86646] font-bold inline-flex items-center gap-1.5 uppercase tracking-wider cursor-pointer"
            >
              ← Back to Sign In
            </button>
          ) : (
            <>
              <span>
                {isSignUp ? 'Already one of us?' : 'Not in the collective yet?'}
              </span>
              <button
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setErrorMessage(null);
                }}
                className="text-[#DF7149] hover:text-[#C86646] font-extrabold uppercase tracking-wider underline underline-offset-4 ml-1 transition-colors cursor-pointer"
              >
                {isSignUp ? 'Sign In Instead' : 'Join Us, Rebel!'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
