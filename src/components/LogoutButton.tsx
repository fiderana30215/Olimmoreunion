import { LogOut } from 'lucide-react';
import { supabase } from '../utils/supabase/client';
import { useNavigate } from 'react-router-dom';

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Erreur lors de la déconnexion:', error.message);
    } else {
      navigate('/login'); // rediriger vers login
    }
  };

  return (
    <button
      onClick={handleLogout}
       className="flex justify-center items-center bg-accent hover:bg-gold-700 text-gray-400 font-medium py-3 rounded-md transition duration-300"
    >
      Se déconnecter &nbsp; &nbsp; <LogOut />
    </button>
  );
}
