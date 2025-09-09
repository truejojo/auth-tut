import React from 'react';

const LogoutButton = () => {
  const handleLogout = () => {
    console.log('Logout clicked');
  };

  return (
    <button type='button' onClick={handleLogout}>
      Logout
    </button>
  );
};

export default LogoutButton;
