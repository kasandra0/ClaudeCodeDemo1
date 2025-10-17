import { createContext, useState, useContext, useEffect } from "react";
import supabase from "../config/supabaseClient";

const AuthContext = createContext<any>(undefined);

import { ReactNode } from "react";

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<any>(undefined);

  // sign up
  const signUpNewUser = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) {
      console.log("Error signing up:", error.message);
      return { success: false, error };
    }
    console.log("User signed up:", data);
    return { success: true, data };
  };
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });
    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    setLoading(false);
  }, []);

  // sign out
  const signOutUser = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.log("Error signing out:", error.message);
    } else {
      setUser(null);
      console.log("User signed out");
    }
  };

  // Sign In
  const signInUser = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      console.log("signin successful: ", data);
      return {success: true, data};
    } catch (error) {
      console.error("Error signing in:", error);
      return { success: false, error };
    }
  };

  // Update Password
  const updatePassword = async (newPassword: string) => {
    try {
      const { data, error } = await supabase.auth.updateUser({
        password: newPassword,
      });
      if (error) {
        console.log("Error updating password:", error.message);
        return { success: false, error };
      }
      console.log("Password updated successfully:", data);
      return { success: true, data };
    } catch (error) {
      console.error("Error updating password:", error);
      return { success: false, error };
    }
  };

  return (
    <AuthContext.Provider value={{ session, signUpNewUser, signInUser, signOutUser, updatePassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const UserAuth = () => {
  return useContext(AuthContext);
};
