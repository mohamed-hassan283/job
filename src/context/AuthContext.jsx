
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase/firebase";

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
    let requestId = 0;

    const unsubscribe = onAuthStateChanged(
      auth,

      async (firebaseUser) => {
        const currentRequest = ++requestId;

        if (!active) return;

        setLoading(true);
        setError(null);

        // User is not logged in
        if (!firebaseUser) {
          setUser(null);
          setUserData(null);
          setLoading(false);
          return;
        }

        // Save authenticated Firebase user
        setUser(firebaseUser);

        try {
          // Get user profile from Firestore
          const userRef = doc(
            db,
            "users",
            firebaseUser.uid
          );

          const userSnapshot = await getDoc(userRef);

          // Prevent outdated requests from updating state
          if (!active || currentRequest !== requestId) {
            return;
          }

          if (userSnapshot.exists()) {
            setUserData(userSnapshot.data());
            setError(null);
          } else {
            setUserData(null);
            setError(
              "User profile not found in Firestore. Please complete your registration."
            );
          }

        } catch (err) {
          console.error("AuthContext error:", err);

          if (active && currentRequest === requestId) {
            setUser(firebaseUser);
            setUserData(null);
            setError(err.message);
          }
        } finally {
          if (active && currentRequest === requestId) {
            setLoading(false);
          }
        }
      },

      (err) => {
        if (!active) return;

        console.error("Firebase authentication listener error:", err);

        setError(err.message);
        setUser(null);
        setUserData(null);
        setLoading(false);
      }
    );

    // Cleanup Firebase listener
    return () => {
      active = false;
      unsubscribe();
    };

  }, []);

  // Normalize user role
  const role = userData?.role
    ? userData.role.toLowerCase().trim()
    : null;

  // Values available throughout JobConnect
  const value = {
    user,
    userData,
    role,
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

  if (context === null) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
