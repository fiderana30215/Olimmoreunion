import { useState } from "react";
import { supabase } from "../utils/supabase/client";
import { useNavigate } from "react-router-dom";
import { useScrollToHash } from "../hooks/useScrollToHash";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  useScrollToHash(10);

  const handleLogin = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return alert(error.message);
    navigate("/admin/dashboard#dashboard");
  };

  return (
    <div id="login" className="realtive min-h-screen flex items-center justify-center bg-blue-50">
      <form onSubmit={handleLogin} className="p-6 max-w-sm w-full border border-accent-gold bg-white rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4 text-accent-gold">Admin Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="mb-4 w-full px-3 py-2 rounded-lg outline-none bg-c0/20 focus:bg-white/30 hover:ring-accent-gold ring-1 ring-white/20 focus:ring-accent-gold text-c0 text-lg transition duration-150"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Mot de passe"
          className="mb-4 w-full px-3 py-2 rounded-lg outline-none bg-c0/20 focus:bg-white/30 hover:ring-accent-gold ring-1 ring-white/20 focus:ring-accent-gold text-c0 text-lg transition duration-150"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className='w-full py-2 md:px-8 text-base md:text-xl text-white bg-c0 hover:bg-accent-gold hover:-translate-y-2 rounded-full transition-all duration-300'>Connexion</button>
      </form>
    </div>
  );
}
