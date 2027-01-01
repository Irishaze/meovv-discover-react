import React, {createContext,useContext,useEffect,useState} from 'react';
import {Navigate,useLocation} from 'react-router-dom';
import {supabase} from './supabase.js';

const AuthContext = createContext(null);
export function useAuth() { return useContext(AuthContext); }

export function AuthProvider({children}) {
  const [session,setSession] = useState(null);
  const [loading,setLoading] = useState(Boolean(supabase));
  useEffect(() => {
    if (!supabase) return;
    const {data} = supabase.auth.onAuthStateChange((_event,next) => {
      setSession(next);
      setLoading(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  const value = {
    session, user:session?.user, isLoggedIn:Boolean(session), loading,
    login: credentials => supabase.auth.signInWithPassword(credentials),
    signup: credentials => supabase.auth.signUp(credentials),
    logout: () => supabase.auth.signOut()
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function RequireAuth({children}) {
  const {loading,isLoggedIn} = useAuth();
  const location = useLocation();
  if (loading) return <p role="status">Checking session…</p>;
  return isLoggedIn ? children : <Navigate replace to="/login" state={{from:location.pathname}} />;
}
