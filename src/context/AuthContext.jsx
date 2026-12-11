
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase";

// Create authentication context
const AuthContext = createContext(null);

// Authentication provider
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    const unsubscribe = onAuthStateChanged(
      auth,
      async (firebaseUser) => {
        if (!active) return;

        setLoading(true);
        setError(null);

        try {
          if (firebaseUser) {
            // Get the user's Firestore profile
            const userRef = doc(db, "users", firebaseUser.uid);
            const userSnapshot = await getDoc(userRef);

            if (!active) return;

            setUser(firebaseUser);

            if (userSnapshot.exists()) {
              setUserData(userSnapshot.data());
            } else {
              setUserData(null);
              setError("User profile not found in Firestore.");
            }
          } else {
            setUser(null);
            setUserData(null);
          }
        } catch (err) {
          console.error("AuthContext error:", err);

          if (active) {
            setUser(firebaseUser);
            setUserData(null);
            setError(err.message);
          }
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      }
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const value = {
    user,
    userData,
    role: userData?.role?.toLowerCase() || null,
    loading,
    error,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
