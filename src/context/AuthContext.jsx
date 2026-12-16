import { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  onAuthStateChanged,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  sendEmailVerification,
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { isInstitutionalEmail } from "@/lib/utils";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const DOMAIN_ERROR = "Only institutional email addresses ending in @ac.bd can be used.";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true until Firebase restores the session
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (u && !isInstitutionalEmail(u.email)) {
        await signOut(auth);
        u = null;
      }
      if (u && !u.emailVerified) {
        // The user may have verified in another tab: refresh the state and token.
        try {
          await u.reload();
          await u.getIdToken(true);
        } catch {
          /* ignore: keep the current state */
        }
      }
      setUser(u);
      setTick((t) => t + 1);
      setLoading(false);
    });
    return unsub;
  }, []);

  const register = useCallback(async (email, password) => {
    if (!isInstitutionalEmail(email)) throw new Error(DOMAIN_ERROR);
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await sendEmailVerification(cred.user);
    await signOut(auth); // must verify first, then sign in
  }, []);

  const login = useCallback(async (email, password) => {
    if (!isInstitutionalEmail(email)) throw new Error(DOMAIN_ERROR);
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    await cred.user.reload();
    await cred.user.getIdToken(true);
    setTick((t) => t + 1);
    return cred.user.emailVerified;
  }, []);

  const loginWithGoogle = useCallback(async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    if (!isInstitutionalEmail(cred.user.email)) {
      await signOut(auth);
      throw new Error(DOMAIN_ERROR);
    }
    if (!cred.user.emailVerified) {
      await signOut(auth);
      throw new Error("This Google account's email is not verified.");
    }
    return true;
  }, []);

  const resendVerification = useCallback(async () => {
    if (auth.currentUser) await sendEmailVerification(auth.currentUser);
  }, []);

  const logout = useCallback(() => signOut(auth), []);

  const isAllowed = Boolean(user && user.emailVerified && isInstitutionalEmail(user.email));

  return (
    <AuthContext.Provider
      value={{ user, loading, isAllowed, register, login, loginWithGoogle, resendVerification, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
