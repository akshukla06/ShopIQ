'use client';

import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import type { User } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, name: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function getFirebaseClient() {
  const [{ auth, googleProvider }, authMod] = await Promise.all([
    import('@/lib/firebase'),
    import('firebase/auth'),
  ]);
  return { auth, googleProvider, ...authMod };
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    let active = true;

    const timer = setTimeout(() => {
      getFirebaseClient()
        .then(({ auth, onAuthStateChanged }) => {
          if (!active) return;
          unsub = onAuthStateChanged(auth, (currentUser) => {
            if (active) {
              setUser(currentUser);
              setLoading(false);
            }
          });
        })
        .catch(() => {
          if (active) setLoading(false);
        });
    }, 50);

    return () => {
      active = false;
      clearTimeout(timer);
      unsub?.();
    };
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    const { auth, signInWithEmailAndPassword } = await getFirebaseClient();
    await signInWithEmailAndPassword(auth, email, password);
  }, []);

  const signUpWithEmail = useCallback(async (email: string, password: string, name: string) => {
    const { auth, createUserWithEmailAndPassword, updateProfile } = await getFirebaseClient();
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    if (userCredential.user && name) {
      await updateProfile(userCredential.user, {
        displayName: name,
      });
      setUser({ ...userCredential.user, displayName: name });
    }
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const { auth, googleProvider, signInWithPopup } = await getFirebaseClient();
    await signInWithPopup(auth, googleProvider);
  }, []);

  const logout = useCallback(async () => {
    const { auth, signOut } = await getFirebaseClient();
    await signOut(auth);
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    const { auth, sendPasswordResetEmail } = await getFirebaseClient();
    await sendPasswordResetEmail(auth, email);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      signInWithEmail,
      signUpWithEmail,
      signInWithGoogle,
      logout,
      resetPassword,
    }),
    [user, loading, signInWithEmail, signUpWithEmail, signInWithGoogle, logout, resetPassword]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
