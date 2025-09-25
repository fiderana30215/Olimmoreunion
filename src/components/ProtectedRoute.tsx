import { useEffect, useState } from "react";
import { supabase } from "../utils/supabase/client";
import { Navigate } from "react-router-dom";

import type { ReactNode } from "react";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<import('@supabase/supabase-js').Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  if (loading) return null;

  return session ? children : <Navigate to="/admin/login" />;
}
