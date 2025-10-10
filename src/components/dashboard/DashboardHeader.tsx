import React from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../../config/supabaseClient';

interface DashboardHeaderProps {
  userName: string;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ userName }) => {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/signin');
  };

  return (
    <div className="mb-8">
      <div className="flex justify-between items-start mb-2">
        <h1 className="text-4xl font-bold text-forest">
          Welcome back, {userName}!
        </h1>
        <button
          onClick={handleSignOut}
          className="px-4 py-2 bg-dusty-rose text-white rounded-lg hover:bg-opacity-90 transition-colors"
        >
          Sign Out
        </button>
      </div>
      <p className="text-dusty-rose">Track your daily habits and build lasting routines</p>
    </div>
  );
};

export default DashboardHeader;
