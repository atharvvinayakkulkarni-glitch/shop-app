import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import React, { createContext, useContext, useEffect, useState } from "react";

GoogleSignin.configure({
  webClientId:
    "139685802570-md682f4jdijsaluepjt6i10od87dltc7.apps.googleusercontent.com",
  offlineAccess: false,
});

type AuthContextType = {
  user:
    | FirebaseAuthTypes.User
    | { uid: string; displayName: string; isGuest: boolean }
    | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  continueAsGuest: () => void;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthContextType["user"]>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged((currentUser) => {
      if (user && "isGuest" in user && user.isGuest) {
        if (loading) setLoading(false);
        return;
      }
      setUser(currentUser);
      if (loading) setLoading(false);
    });

    return unsubscribe;
  }, [loading, user]);

  const loginWithGoogle = async () => {
    try {
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      const signInResult = await GoogleSignin.signIn();

      if (signInResult.type === "cancelled") {
        console.log("User cancelled sign in");
        return;
      }

      if (signInResult.type !== "success" || !signInResult.data?.idToken) {
        throw new Error("No sign in result data returned");
      }

      const googleCredential = auth.GoogleAuthProvider.credential(
        signInResult.data.idToken,
      );

      await auth().signInWithCredential(googleCredential);
    } catch (error: any) {
      if (
        String(error).includes("DEVELOPER_ERROR") ||
        String(error?.message).includes("DEVELOPER_ERROR")
      ) {
        console.error("DEVELOPER_ERROR: SHA-1 mismatch");
        alert("Developer Error: Firebase lacks the Android SHA-1 fingerprint.");
      } else {
        console.error("Failed to sign in with Google: ", error);
        alert("Sign in failed: " + (error?.message || error));
      }
    }
  };

  const continueAsGuest = () => {
    setUser({
      uid: Math.random().toString(36).substring(7),
      displayName: "Guest User",
      isGuest: true,
    });
  };

  const logout = async () => {
    try {
      if (user && "isGuest" in user && user.isGuest) {
        setUser(null);
        return;
      }
      await Promise.all([auth().signOut(), GoogleSignin.signOut()]);
    } catch (error) {
      console.error("Failed to logout:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, loginWithGoogle, continueAsGuest, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
