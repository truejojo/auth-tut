import { LogOut } from 'lucide-react';

const LogoutButton = () => {
  const handleLogout = () => {
    console.log('Logout clicked');
  };

  return (
    <button type='button' title='Logout' onClick={handleLogout}>
      <LogOut />
    </button>
  );
};

export default LogoutButton;
